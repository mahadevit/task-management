import api from '../../taskAPI/taskmngt'

export const fetchUsersAPI = async () => {
  const response = await api.get('/users');
  console.log(response.data);
  return response.data;
  
};

export const addUserAPI = async (taskData) => {
  const response = await api.post('/users', taskData);
  console.log(response.data);
  return response.data;
};

export const updateUserAPI = async (id, data) => {
  const response = await api.patch(`/users/${id}`, data);
  return response.data;
};

export const deleteUserAPI = async (id) => {
    console.log("Deleting task id:", id);
  await api.delete(`${'/users'}/${id}`);
  return id;
};