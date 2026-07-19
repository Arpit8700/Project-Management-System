const Task = require("../models/Task");

const createTask = async (req,res)=>{

try{

const {
title,
description,
project,
assignedTo,
dueDate
}=req.body;

if(!title || !description || !project){

return res.status(400).json({
message:"Please fill required fields"
});

}

const task=await Task.create({

title,
description,
project,
assignedTo,
dueDate

});

res.status(201).json({

success:true,
message:"Task Created Successfully",
task

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};

const getTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            project: req.params.projectId
        })
        .populate("assignedTo", "name email")
        .populate("project", "title");

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const updateTask = async (req,res)=>{

try{

const task=await Task.findById(req.params.id);

if(!task){

return res.status(404).json({

message:"Task Not Found"

});

}

task.title=req.body.title || task.title;

task.description=req.body.description || task.description;

task.status=req.body.status || task.status;

task.assignedTo=req.body.assignedTo || task.assignedTo;

task.dueDate=req.body.dueDate || task.dueDate;

await task.save();

res.status(200).json({

success:true,

message:"Task Updated Successfully",

task

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};

const deleteTask = async (req,res)=>{

try{

const task=await Task.findById(req.params.id);

if(!task){

return res.status(404).json({

message:"Task Not Found"

});

}

await task.deleteOne();

res.status(200).json({

success:true,

message:"Task Deleted Successfully"

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports={
createTask,
getTasks,
updateTask,
deleteTask
};