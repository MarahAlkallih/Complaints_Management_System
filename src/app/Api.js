import axios from "axios";

// استخدام baseURL من متغيرات البيئة (Vite)
// يمكن تغيير القيمة في ملف .env
const baseURL = import.meta.env.VITE_API_BASE_URL  ;

const Api = axios.create({
  baseURL: "/api",
});

Api.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    await new Promise(resolve => setTimeout(resolve, 300));

    return config;
  },
  (error) => Promise.reject(error)
);

// GET Request
export const apiGet = async (url, params = {}) => {
  const response = await Api.get(url, { params });
  return response.data;
};

// POST Request
export const post = async (url, data = {}) => {
  const response = await Api.post(url, data);
  console.log(response.data);
  return response.data;
};

// PUT Request
export const patch = async (url, data = {}) => {
  const response = await Api.patch(url, data);
  return response.data;
};

export const Delete = async (url) => {
  const response = await Api.delete(url);
  return response.data;
};

export default Api;
