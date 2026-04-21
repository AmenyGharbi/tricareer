import { APICore } from './apiCore';

const api = new APICore();
const BASE_URL = '/api/levels';

// Fetch all levels
const ApiFetchLevels = () => {
  return api.getData(BASE_URL);
};

// Fetch a level by ID
const ApiFetchLevelById = (id: number) => {
  return api.getById(BASE_URL, id);
};

// Add a new level
const ApiPostLevel = (data: { description: string }) => {
  return api.create(BASE_URL, data);
};

// Update an existing level
const ApiUpdateLevel = (data: { idLevel: number; description: string }) => {
  return api.putSimple(BASE_URL, data);
};

// Delete a level by ID
const ApiDeleteLevel = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

export {
  ApiFetchLevels,
  ApiFetchLevelById,
  ApiPostLevel,
  ApiUpdateLevel,
  ApiDeleteLevel
};
