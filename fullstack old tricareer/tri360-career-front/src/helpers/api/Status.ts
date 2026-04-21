import { Status } from '../model/Status';
import { APICore } from './apiCore';

const api = new APICore();
const BASE_URL = '/api/status'; // Mise à jour pour correspondre à 'statuses'

// Fetch all statuses
const ApiFetchStatuses = () => {
  return api.getData(BASE_URL);
};

// Fetch a status by ID
const ApiFetchStatusById = (id: number) => {
  return api.getById(BASE_URL, id);
};

// Add a new status
const ApiPostStatus = (data: { nameStatus: string; colorS: string }) => {
  return api.create(BASE_URL, data);
};

// Update an existing status
const ApiUpdateStatus = (data: Status) => {
  return api.putSimple(`${BASE_URL}`, data); // Notez l'inclusion de l'ID dans l'URL
};

// Delete a status by ID
const ApiDeleteStatus = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

export { ApiFetchStatuses, ApiFetchStatusById, ApiPostStatus, ApiUpdateStatus, ApiDeleteStatus };
