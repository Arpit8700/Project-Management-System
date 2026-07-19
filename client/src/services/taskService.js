import API from "./api";

export const createTask = async (taskData) => {

    const token = localStorage.getItem("token");

    const response = await API.post(
        "/tasks",
        taskData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const getTasks = async (projectId) => {

    const token = localStorage.getItem("token");

    const response = await API.get(
        `/tasks/${projectId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const updateTask = async (id, taskData) => {

    const token = localStorage.getItem("token");

    const response = await API.put(
        `/tasks/${id}`,
        taskData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const deleteTask = async (id) => {

    const token = localStorage.getItem("token");

    const response = await API.delete(
        `/tasks/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};