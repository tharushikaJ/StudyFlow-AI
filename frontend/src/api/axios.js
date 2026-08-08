import axios from "axios";

const API = axios.create({
  baseURL: "https://studyflow-ai-production-9050.up.railway.app/api"
});

export default API;