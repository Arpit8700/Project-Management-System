const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUsers
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// Get All Users
router.get("/users", protect, getUsers);

// Protected Route
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "Welcome User",
        user: req.user
    });
});

module.exports = router;