import axios from "axios";
import { BASE_URL } from "../constants";

const baseURL = import.meta.env.VITE_API_BASE_URL || BASE_URL;

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
