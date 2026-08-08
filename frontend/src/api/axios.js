import axios from "axios";

const API = axios.create({
  baseURL: "https://studyflow-ai-production-80e9.up.railway.app/"
});

export default API;