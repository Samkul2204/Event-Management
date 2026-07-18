const User = require("../models/user.model.js");
const { OAuth2Client } = require("google-auth-library"); // npm i google-auth-library

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


// ================= GENERATE TOKEN =================

const generateAccessTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = await user.genrateAccessToken();
    return accessToken;
  } catch (error) {
    console.log(error);
    return null;
  }
};


// ================= REGISTER =================

const register = async (req, res) => {
  try {
    const { fullName, email, mobile_no, gender, password } = req.body;

    if (!fullName || !email || !mobile_no || !gender || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existedUser = await User.findOne({ $or: [{ email }, { mobile_no }] });

    if (existedUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({ fullName, email, mobile_no, gender, password });

    if (gender === "male") {
      user.avatar = "https://res.cloudinary.com/dtdlad1ud/image/upload/v1703938887/y18sqhaus4snghlhcscm.jpg";
    } else {
      user.avatar = "https://res.cloudinary.com/dtdlad1ud/image/upload/v1703939018/yl9frkeayfp9wftlfz8l.jpg";
    }

    await user.save({ validateBeforeSave: false });

    const accessToken = await generateAccessTokens(user._id);

    console.log("NEW USER REGISTERED : ", user.fullName);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      accessToken,
      user: {
        _id:       user._id,
        fullName:  user.fullName,
        email:     user.email,
        mobile_no: user.mobile_no,
        gender:    user.gender,
        avatar:    user.avatar,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= LOGIN =================

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: "Invalid password" });
    }

    if (user.block === true) {
      return res.status(403).json({ success: false, message: "Your account is suspended" });
    }

    const accessToken = await generateAccessTokens(user._id);

    console.log("USER LOGIN : ", user.fullName);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      user: {
        _id:       user._id,
        fullName:  user.fullName,
        email:     user.email,
        mobile_no: user.mobile_no,
        gender:    user.gender,
        avatar:    user.avatar,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= LOGOUT =================

const logout = async (req, res) => {
  try {
    return res.status(200).json({ success: true, message: "Logout successful" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= GET PROFILE =================

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password -otp");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      user: {
        _id:       user._id,
        fullName:  user.fullName,
        email:     user.email,
        mobile_no: user.mobile_no,
        gender:    user.gender,
        avatar:    user.avatar,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= UPDATE PROFILE =================

const updateProfile = async (req, res) => {
  try {
    const { fullName, mobile_no } = req.body;
    const updateFields = {};
    if (fullName)   updateFields.fullName  = fullName;
    if (mobile_no)  updateFields.mobile_no = Number(mobile_no);

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).select("-password -otp");

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        _id:       updatedUser._id,
        fullName:  updatedUser.fullName,
        email:     updatedUser.email,
        mobile_no: updatedUser.mobile_no,
        gender:    updatedUser.gender,
        avatar:    updatedUser.avatar,
        createdAt: updatedUser.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= GOOGLE AUTH =================
// POST /api/v1/users/google
// Body: { credential: "<google_id_token>" }
//
// Flow:
//  1. Frontend (Login.jsx) uses @react-oauth/google → opens Google consent screen
//  2. User picks their account & approves → Google returns an ID token (credential)
//  3. Frontend POSTs that credential here
//  4. We verify it with Google, extract name/email/picture
//  5. Find existing user by email → login them
//     OR create new user from Google profile → register them
//  6. Return same JWT shape as regular /login so frontend handles both identically

const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential token is required.",
      });
    }

    // ── Step 1: Verify the ID token with Google's servers ──────────────────
    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken:  credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired Google token. Please try again.",
      });
    }

    const { name, email, picture } = payload;

    // ── Step 2: Find existing user by email ────────────────────────────────
    let user = await User.findOne({ email });

    if (user) {
      // Blocked check
      if (user.block) {
        return res.status(403).json({
          success: false,
          message: "Your account has been suspended. Please contact support.",
        });
      }

      // Update avatar from Google if user has none
      if (!user.avatar && picture) {
        user.avatar = picture;
        await user.save({ validateBeforeSave: false });
      }

      console.log("GOOGLE LOGIN (existing user) : ", user.fullName);

    } else {
      // ── Step 3: Create new user from Google profile ──────────────────────
      // mobile_no is required & unique in schema — use 0 as placeholder.
      // The app should prompt the user to complete their profile after login.
      const randomPassword =
        Math.random().toString(36).slice(-12) +
        Math.random().toString(36).slice(-12);

      // Pick a default avatar based on Google picture or generic fallback
      const defaultAvatar = picture ||
        "https://res.cloudinary.com/dtdlad1ud/image/upload/v1703939018/yl9frkeayfp9wftlfz8l.jpg";

      user = new User({
        fullName:  name,
        email:     email,
        avatar:    defaultAvatar,
        password:  randomPassword,    // hashed by pre-save hook
        mobile_no: 0,                 // placeholder — prompt user to update
        gender:    "Not specified",   // placeholder — prompt user to update
      });

      await user.save();

      console.log("GOOGLE LOGIN (new user created) : ", user.fullName);
    }

    // ── Step 4: Generate your app JWT — same as regular login ──────────────
    const accessToken = await generateAccessTokens(user._id);

    return res.status(200).json({
      success: true,
      message: "Google login successful.",
      accessToken,
      user: {
        _id:       user._id,
        fullName:  user.fullName,
        email:     user.email,
        mobile_no: user.mobile_no,
        gender:    user.gender,
        avatar:    user.avatar,
      },
    });

  } catch (error) {
    console.error("[googleAuth] Error:", error);
    return res.status(500).json({
      success: false,
      message: "Google login failed. Please try again.",
    });
  }
};


// ================= ALL USERS (admin) =================

const alluser = async (req, res) => {
  try {
    const users = await User.find({}).select("-password -otp");
    return res.status(200).json({ success: true, users });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= BLOCK / UNBLOCK USER (admin) =================

const blockandunblockuser = async (req, res) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    user.block = !user.block;
    await user.save({ validateBeforeSave: false });
    return res.status(200).json({
      success: true,
      message: `User ${user.block ? "blocked" : "unblocked"} successfully`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


// ================= EXPORTS =================

module.exports = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  googleAuth,           // ← newly added
  alluser,
  blockandunblockuser,
};