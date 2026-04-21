import axios from "axios";
import api from '../../taskAPI/taskmngt'
const BASE_URL = "http://localhost:3002/users";

// Login API
export const loginAPI = async ({ username, password }) => {
  const response = await api.get(
    `/users?username=${username}&password=${password}`
  );

  return response.data;
};

// Register API
export const registerAPI = async (userData) => {
  const response = await axios.post(BASE_URL, userData);
  return response.data;
};

// Get all users
export const getUsersAPI = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// Get single user by id
export const getUserByIdAPI = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};