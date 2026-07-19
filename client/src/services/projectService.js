import API from "./api";

// Function to create a new project
export const createProject = async (projectData) => {

    const token = localStorage.getItem("token");

    const response = await API.post(
        "/projects",
        projectData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// Function to get all projects
export const getProjects = async () => {

    const token = localStorage.getItem("token");

    const response = await API.get(
        "/projects",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};

// Function to get a single project by ID
export const updateProject = async (id, projectData) => {

    const token = localStorage.getItem("token");

    const response = await API.put(
        `/projects/${id}`,
        projectData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};

// Function to delete a project by ID
export const deleteProject = async (id) => {

    const token = localStorage.getItem("token");

    const response = await API.delete(
        `/projects/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};