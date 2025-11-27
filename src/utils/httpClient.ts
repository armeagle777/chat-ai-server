import axios from "axios";

const http = axios.create({
  baseURL: process.env.GOV_API_BASE_URL || "http://internal-gov-api",
  timeout: 10000,
});

export default http;
