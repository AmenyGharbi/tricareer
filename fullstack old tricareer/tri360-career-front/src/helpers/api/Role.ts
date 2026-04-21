import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL = '/api/Roles';

const ApiFetchRoles = () => {
  return api.getData(`${BASE_URL}`);
};

const ApiFetchRoleById = (id?: number) => {
  return api.getById(BASE_URL, id!);
};

const ApiPostRole = (data: any) => {
  return api.create(BASE_URL, data);
};

const ApiUpdateRole = (data: any) => {
  return api.putSimple(BASE_URL, data);
};

const ApiDeleteRole = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

export { ApiFetchRoles, ApiFetchRoleById, ApiPostRole, ApiUpdateRole, ApiDeleteRole };
