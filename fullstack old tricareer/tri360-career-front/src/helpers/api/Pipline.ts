import Pipline from '../model/Pipline';
import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL = '/api/Piplines';
// Fetch all Piplines
const ApiFetchPiplines = () => {
  return api.getData(BASE_URL);
};

// Fetch a Pipline by ID
const ApiFetchPiplineById = (id: number) => {
  return api.getById(BASE_URL, id);
};

// Add a new Pipline
const ApiPostPipline = (data: Pipline) => {
  return api.create(BASE_URL, data);
};

// Update an existing Pipline
const ApiUpdatePipline = (data: Pipline) => {
  return api.putSimple(BASE_URL, data);
};

// Delete a Pipline by ID
const ApiDeletePipline = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};
export { ApiFetchPiplines, ApiFetchPiplineById, ApiPostPipline, ApiUpdatePipline, ApiDeletePipline };
