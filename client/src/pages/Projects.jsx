import { useEffect, useState } from "react";
import {
    createProject,
    getProjects,
    updateProject,
    deleteProject
} from "../services/projectService";
import { getUsers } from "../services/authService";

function Projects() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [projects, setProjects] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [users, setUsers] = useState([]);
    const [selectedMembers, setSelectedMembers] = useState([]);

    const loadProjects = async () => {

        try {

            const data = await getProjects();

            setProjects(data.projects);

        } catch (error) {

            console.log(error);

        }

    };

    const loadUsers = async () => {

        try {

            const data = await getUsers();

            setUsers(data.users);

        } catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        try {

            await deleteProject(id);

            alert("Project Deleted Successfully");

            loadProjects();

        } catch (error) {

            console.log(error.response?.data);

            alert(error.response?.data?.message || "Delete Failed");

        }

    };

    const handleCreate = async () => {

        try {

            if (editingId) {

                await updateProject(editingId, {
                    title,
                    description,
                    members: selectedMembers
                });

                alert("Project Updated Successfully");

                setEditingId(null);

            } else {

                await createProject({
                    title,
                    description,
                    members: selectedMembers
                });

                alert("Project Created Successfully");

            }

            loadProjects();

            setTitle("");
            setDescription("");
            setSelectedMembers([]);

        } catch (error) {

            console.log(error.response?.data);

            alert(error.response?.data?.message || "Operation Failed");

        }

    };

    useEffect(() => {

        loadProjects();
        loadUsers();

    }, []);

    return (

        <div style={{ padding: "30px" }}>

            <h1>Create Project</h1>

            <br />

            <input
                type="text"
                placeholder="Project Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br /><br />

            <textarea
                placeholder="Project Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <br /><br />

            <h3>Select Team Members</h3>

            {
                users.map((user) => (

                    <div key={user._id}>

                        <input
                            type="checkbox"
                            checked={selectedMembers.includes(user._id)}
                            onChange={(e) => {

                                if (e.target.checked) {

                                    setSelectedMembers([
                                        ...selectedMembers,
                                        user._id
                                    ]);

                                } else {

                                    setSelectedMembers(
                                        selectedMembers.filter(
                                            (id) => id !== user._id
                                        )
                                    );

                                }

                            }}
                        />

                        {user.name}

                    </div>

                ))
            }

            <br />

            <button onClick={handleCreate}>
                {editingId ? "Update Project" : "Create Project"}
            </button>

            <hr />

            <h2>All Projects</h2>

            {
                projects.map((project) => (

                    <div
                        key={project._id}
                        style={{
                            border: "1px solid white",
                            margin: "15px",
                            padding: "10px"
                        }}
                    >

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <button
                            onClick={() => {

                                setEditingId(project._id);
                                setTitle(project.title);
                                setDescription(project.description);

                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(project._id)}
                            style={{
                                marginLeft: "10px"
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

export default Projects;