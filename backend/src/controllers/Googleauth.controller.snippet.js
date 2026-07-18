// ─────────────────────────────────────────────────────────────────────────────
// ADD THESE TO THE TOP OF YOUR EXISTING user.controller.js
// ─────────────────────────────────────────────────────────────────────────────
const { OAuth2Client } = require("google-auth-library");   // npm i google-auth-library

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ─────────────────────────────────────────────────────────────────────────────
// GOOGLE AUTH CONTROLLER
// POST /api/v1/users/google
// Body: { credential: "<google_id_token>" }
//
// Flow:
//  1. Verify the Google ID token with google-auth-library
//  2. Extract name, email, picture from the verified payload
//  3. Find existing user by email  ─┐ if found  → generate JWT & return
//  4. OR create a new user          ─┘ if new    → save with random password
//     (mobile_no & gender are not provided by Google so we set safe defaults
//      and mark the account as googleAccount so your app can prompt the user
//      to complete their profile later if needed)
//  5. Return the same shape as your existing /login endpoint so the frontend
//     code doesn't need separate handling
// ─────────────────────────────────────────────────────────────────────────────
const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential token is required.",
      });
    }

    // ── 1. Verify the ID token with Google ──────────────────────────────────
    let payload;
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } catch {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired Google token. Please try again.",
      });
    }

    const { name, email, picture, sub: googleId } = payload;

    // ── 2. Find or create user ───────────────────────────────────────────────
    let user = await User.findOne({ email });

    if (user) {
      // Existing user — update avatar from Google if they don't have one
      if (!user.avatar && picture) {
        user.avatar = picture;
        await user.save({ validateBeforeSave: false });
      }

      // Blocked check
      if (user.block) {
        return res.status(403).json({
          success: false,
          message: "Your account has been blocked. Please contact support.",
        });
      }
    } else {
      // New user — create account from Google profile
      // mobile_no is required & unique in your schema; we use 0 as a placeholder.
      // The frontend should prompt the user to complete their profile after login.
      const randomPassword =
        Math.random().toString(36).slice(-10) +
        Math.random().toString(36).slice(-10);

      user = new User({
        fullName:    name,
        email:       email,
        avatar:      picture || null,
        password:    randomPassword,   // will be hashed by pre-save hook
        mobile_no:   0,                // placeholder — prompt user to update
        gender:      "Not specified",  // placeholder — prompt user to update
        googleAccount: true,           // optional flag (add to schema if desired)
      });

      await user.save();
    }

    // ── 3. Generate your app's JWT (same as /login) ──────────────────────────
    const accessToken = await user.genrateAccessToken();

    // ── 4. Return the same shape as your /login endpoint ─────────────────────
    return res.status(200).json({
      success: true,
      message: "Google login successful.",
      accessToken,
      user: {
        _id:      user._id,
        fullName: user.fullName,
        email:    user.email,
        avatar:   user.avatar,
        mobile_no: user.mobile_no,
        gender:   user.gender,
      },
    });
  } catch (error) {
    console.error("[googleAuth] Unexpected error:", error);
    return res.status(500).json({
      success: false,
      message: "Google login failed. Please try again.",
    });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// Make sure you add  googleAuth  to your module.exports at the bottom:
//
//   module.exports = { register, login, logout, getProfile, updateProfile, googleAuth };
//
// ─────────────────────────────────────────────────────────────────────────────