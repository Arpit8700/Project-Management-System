import { useEffect, useState } from "react";
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
} from "../services/taskService";

import {
         createComment, 
         getComments,
         deleteComment 
        } from "../services/commentService";

import { getUsers } from "../services/authService";
import { getProjects } from "../services/projectService";

function Tasks() {

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [project, setProject] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    
    const [assignedTo, setAssignedTo] = useState("");
    const [comment, setComment] = useState("");
    const [selectedTask, setSelectedTask] = useState(null);
    const [comments, setComments] = useState({});

    // Load Projects
    const loadProjects = async () => {

        try {

            const data = await getProjects();

            setProjects(data.projects);

        } catch (error) {

            console.log(error);

        }

    };

    // Load Users
    const loadUsers = async () => {

       try {

           const data = await getUsers();

           setUsers(data.users);

        } catch (error) {

            console.log(error);

        }

};

    // Load Tasks
    const loadTasks = async (projectId) => {

        if (!projectId) return;

        try {

            const data = await getTasks(projectId);

            setTasks(data.tasks);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        loadProjects();
        loadUsers();

    }, []);

    useEffect(() => {

    tasks.forEach((task) => {

        loadComments(task._id);

    });

    }, [tasks]);

    // Project Change
    const handleProjectChange = (e) => {

        setProject(e.target.value);

        loadTasks(e.target.value);

    };

    // Create / Update Task
    const handleCreate = async () => {

        try {

            if (isEditing) {

                const data = await updateTask(editingId, {
                    title,
                    description,
                    project,
                    assignedTo
                });

                alert(data.message);

                setIsEditing(false);
                setEditingId(null);

            } else {

                const data = await createTask({
                    title,
                    description,
                    project,
                    assignedTo
                });

                alert(data.message);

            }

            setTitle("");
            setDescription("");
            setAssignedTo("");
            await loadTasks(project);

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Something Went Wrong");

        }

    };

    // Delete Task
    const handleDelete = async (id) => {

        try {

            const data = await deleteTask(id);

            alert(data.message);

            await loadTasks(project);

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Delete Failed");

        }

    };

    // Create Comment
    const handleComment = async (taskId) => {

    try {

        const data = await createComment({

            task: taskId,

            text: comment

        });

        alert(data.message);

        setComment("");

        setSelectedTask(null);

        await loadComments(taskId);

    } catch (error) {

        console.log(error);

        alert(error.response?.data?.message || "Comment Failed");

    }
};

 // Load Comments
const loadComments = async (taskId) => {

    try {

        const data = await getComments(taskId);

        setComments((prev) => ({

            ...prev,

            [taskId]: data.comments

        }));

    } catch (error) {

        console.log(error);

    }

};

// Delete Comment
const handleDeleteComment = async (commentId, taskId) => {

    try {

        const data = await deleteComment(commentId);

        alert(data.message);

        await loadComments(taskId);

    } catch (error) {

        console.log(error);

        alert(error.response?.data?.message || "Delete Failed");

    }

};

    return (

        <div>

            <h1>Create Task</h1>

            <select
                value={project}
                onChange={handleProjectChange}
            >

                <option value="">
                    Select Project
                </option>

                {

                    projects.map((item) => (

                        <option
                            key={item._id}
                            value={item._id}
                        >

                            {item.title}

                        </option>

                    ))

                }

            </select>

            <br /><br />

            <input
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br /><br />

            <textarea
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <br /><br />

            <select
    value={assignedTo}
    onChange={(e) => setAssignedTo(e.target.value)}
    >

    <option value="">
        Assign To
    </option>

    {

        users.map((user) => (

            <option
                key={user._id}
                value={user._id}
            >

                {user.name}

            </option>

        ))

    }

</select>

<br /><br />

            <button onClick={handleCreate}>

                {

                    isEditing
                        ? "Update Task"
                        : "Create Task"

                }

            </button>

            <hr />

            <h2>All Tasks</h2>

            {

                tasks.map((task) => (

                    <div
                        key={task._id}
                        style={{
                            border: "1px solid white",
                            padding: "15px",
                            marginBottom: "15px"
                        }}
                    >

                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <p>Status : {task.status}</p>

                        <p>
                            Assigned To : {task.assignedTo?.name || "Not Assigned"}</p>

                        <input
                              type="text"
                              placeholder="Write a comment..."
                              value={selectedTask === task._id ? comment : ""}
                              onChange={(e) => {

                                setSelectedTask(task._id);

                                setComment(e.target.value);

                              }}
                            />

                        <br /><br />

                         <button onClick={() => handleComment(task._id)}>

                        Add Comment

                         </button>

                    <br /><br />

                <h4>Comments</h4>

            {

    comments[task._id] && comments[task._id].length > 0 ? (

        comments[task._id].map((item) => (

            <div key={item._id}>

                <p>{item.comment}</p>

                <button
                    onClick={() => {
                        if (window.confirm("Delete this comment?")) {
                            handleDeleteComment(item._id, task._id);
                        }
                    }}
                >
                    Delete Comment
                </button>

                <hr />

            </div>

        ))

    ) : (

        <p>No comments yet.</p>

    )
}

<br /><br />

                        <button

                            onClick={() => {

                                setTitle(task.title);
                                setDescription(task.description);
                                setEditingId(task._id);
                                setIsEditing(true);

                            }}

                        >

                            Edit

                        </button>

                        {" "}

                        <button

                            onClick={() => {

                                if (window.confirm("Delete this Task?")) {

                                    handleDelete(task._id);

                                }

                            }}

                        >

                            Delete

                        </button>

                    </div>

                ))

            }

        </div>

    );

}

export default Tasks;