import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api/auth";

export const loginUser = async (formData) => {
  const response = await axios.post(`${API_URL}/login`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
