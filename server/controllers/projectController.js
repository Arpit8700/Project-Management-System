const Project = require("../models/Project");

// Create Project
const createProject = async (req, res) => {

    try {

        const {
            title,
            description,
            members = []
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const allMembers = [...new Set([req.user.id, ...members])];

        const project = await Project.create({
            title,
            description,
            owner: req.user.id,
            members: allMembers
        });

        res.status(201).json({
            success: true,
            message: "Project Created Successfully",
            project
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Get All Projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.user.id
    })
      .populate("owner", "name email")
      .populate("members", "name email");

    res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

//single Project
const getSingleProject = async (req, res) => {
    try {

        const project = await Project.findById(req.params.id)
            .populate("owner", "name email")
            .populate("members", "name email");

        if (!project) {
            return res.status(404).json({
                message: "Project Not Found"
            });
        }

        res.status(200).json(project);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Update Project
const updateProject = async (req, res) => {

    try {

        const { title, description } = req.body;

        const project = await Project.findById(req.params.id);

        if (!project) {

            return res.status(404).json({
                message: "Project Not Found"
            });

        }

        project.title = title || project.title;

        project.description = description || project.description;

        await project.save();

        res.status(200).json({
            success: true,
            message: "Project Updated Successfully",
            project
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

//Delete Project
const deleteProject = async (req, res) => {

    try {

        const project = await Project.findById(req.params.id);

        if (!project) {

            return res.status(404).json({
                message:"Project Not Found"
            });

        }

        await project.deleteOne();

        res.status(200).json({
            success:true,
            message:"Project Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message:error.message
        });

    }

};


// Export Functions
module.exports = {
  createProject,
  getProjects,
  getSingleProject,
  updateProject,
  deleteProject
};

