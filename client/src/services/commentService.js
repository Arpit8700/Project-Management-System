import API from "./api";

// Create Comment
export const createComment = async (commentData) => {

    const token = localStorage.getItem("token");

    const response = await API.post(
        "/comments",
        commentData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// Get Comments
export const getComments = async (taskId) => {

    const token = localStorage.getItem("token");

    const response = await API.get(
        `/comments/${taskId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// Delete Comment
export const deleteComment = async (id) => {

    const token = localStorage.getItem("token");

    const response = await API.delete(
        `/comments/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};