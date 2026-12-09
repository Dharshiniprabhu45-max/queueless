
import axios from "axios";

const API = axios.create({
  baseURL: "https://queueless-backend-bwk2.onrender.com/api",
});

export default API;


