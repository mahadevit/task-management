// src/features/tasks/taskAPI.js
 
import api from '../../taskAPI/taskmngt' 

export const fetchTasksAPI = async () => {
  const response = await api.get('/tasks');
  return response.data;
};

export const addTaskAPI = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

export const updateTaskAPI = async (id, updatedTask) => {
  const response = await api.put(`/tasks/${id}`, updatedTask);
  return response.data;
};

export const deleteTaskAPI = async (id) => {
    console.log("Deleting task id:", id);
  await api.delete(`${'/tasks'}/${id}`);
  return id;
};