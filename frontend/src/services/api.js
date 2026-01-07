import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    headers: {
        "x-api-key": import.meta.env.VITE_API_KEY, 
    },
});

export const getCategories = () => api.get("/categories");
export const getArtisans = () => api.get("/artisans");
export const getArtisan = id => api.get(`/artisans/${id}`);
export const searchArtisans = nom => api.get(`/artisans/recherche?nom=${nom}`);
export const sendMessage = (email, data) =>
    api.post(`/artisans/contact/${email}`, data);

export default api;
