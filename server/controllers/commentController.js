const Comment = require("../models/Comment");

// Create Comment
const createComment = async (req, res) => {

    try {

        const { text, task } = req.body;

        const newComment = await Comment.create({

            comment: text,      // <-- Ye line fix hai

            task,

            user: req.user.id

        });

        res.status(201).json({

            message: "Comment Added Successfully",

            comment: newComment

        });

    } catch (error) {

        console.error("Create Comment Error:", error);

        res.status(500).json({

            message: error.message

        });

    }

};

// Get Comments
const getComments = async (req, res) => {

    try {

        const comments = await Comment.find({
            task: req.params.taskId
        })
        .populate("user", "name email");

        res.status(200).json({
            success: true,
            count: comments.length,
            comments
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Comment
const deleteComment = async (req, res) => {

    try {

        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment Not Found"
            });
        }

        await comment.deleteOne();

        res.status(200).json({
            success: true,
            message: "Comment Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createComment,
    getComments,
    deleteComment
};