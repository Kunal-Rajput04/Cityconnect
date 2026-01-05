// src/utils/axiosInstance.js
// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: "/api", // Spring Boot backend will be proxied to /api in dev or served from same domain in prod
//   withCredentials: true, // send cookies for session auth
// });

// export default axiosInstance;

import axios from 'axios';
const axiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,
});
export default axiosInstance;
