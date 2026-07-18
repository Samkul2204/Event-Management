const User = require("../models/user.model.js");
const jwt = require("jsonwebtoken");

const verifyJWT = async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.json({
        success: false,
        message: "Unauthorized request",
      });
    }

    const decodedToken = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    const user = await User.findById(decodedToken?._id).select(
      "-password -otp"
    );

    // ✅ Check user exists FIRST
    if (!user) {
      return res.json({
        success: false,
        message: "Invalid Access Token",
      });
    }

    // ✅ Then check if blocked
    if (user.block === true) {
      return res.json({
        success: false,
        message: "Your account is suspended",
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.json({
      success: false,
      message: error?.message || "Something went wrong",
    });
  }
};

// ✅ Export as object so destructuring works in router
module.exports = { verifyJWT };