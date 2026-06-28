import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost/yr/euro/backend",
  withCredentials: true,
});

export default api;