const express = require("express");
const router = express.Router();

const {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  googleAuth,       // ← newly added
} = require("../controllers/user.controller.js");

const { verifyJWT } = require("../middleware/auth.middleware.js");
const upload = require("../middleware/multer.middleware.js");

// REGISTER
router.post("/register", upload.none(), register);

// LOGIN
router.post("/login", upload.none(), login);

// LOGOUT
router.post("/logout", verifyJWT, upload.none(), logout);

// GET PROFILE
router.get("/profile", verifyJWT, getProfile);

// UPDATE PROFILE
router.put("/profile", verifyJWT, upload.none(), updateProfile);

// GOOGLE OAUTH  ← newly added
// POST /api/v1/users/google
// Body: { credential: "<google_id_token>" }
router.post("/google", googleAuth);

module.exports = router;