const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");

// Create Comment
router.post("/", protect, createComment);

// Get All Comments of a Task
router.get("/:taskId", protect, getComments);

// Delete Comment
router.delete("/:id", protect, deleteComment);

module.exports = router;