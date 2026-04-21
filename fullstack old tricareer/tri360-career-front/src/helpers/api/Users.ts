import { APICore } from './apiCore';

const api = new APICore();
const BASE_URL = '/api/users'; // Mise à jour pour correspondre à 'users'

// Fetch all users
const ApiFetchUsers = () => {
  return api.getData(BASE_URL);
};

// Fetch a user by ID
const ApiFetchUserById = (id: number) => {
  return api.getById(BASE_URL, id);
};

const ApiFetchUserByRoleId = (roleId: number) => {
  return api.getById(BASE_URL + '/GetUsersByRole', roleId);
};

// Add a new user
const ApiPostUser = (data: { name: string; email: string; role: string }) => {
  return api.create(BASE_URL, data);
};

// Update an existing user
const ApiUpdateUser = (data: { id: number; name: string; email: string; role: string; telephone: string; adresse: string; prename: string; password: string }) => {
  return api.putSimple(`${BASE_URL}`, data); // Notez l'inclusion de l'ID dans l'URL
};

// Delete a user by ID
const ApiDeleteUser = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

export { ApiFetchUsers, ApiFetchUserById, ApiPostUser, ApiUpdateUser, ApiDeleteUser, ApiFetchUserByRoleId };
