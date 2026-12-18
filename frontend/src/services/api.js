import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export const checkBackendHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};

export default api;