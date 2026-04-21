import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL = '/api/Application';
const BASE_URL_JOB = '/api/JobPosting';

const ApifetchApplication = () => {
  return api.getData(`${BASE_URL}/getAllApps`);
};
const ApifetchApplicationById = (id: any) => {
  return api.getById(BASE_URL, id);
};
// const ApiPostApplication=(data : any)=>{
//     return api.create(BASE_URL , data);
// }
const ApiPostApplication = (data: any) => {
  return api.create(`${BASE_URL}/ApplicationAndAiResult`, data);
};
const ApiDownloadCv = (data: any) => {
  return api.create(`${BASE_URL}/DownloadCV`, data);
};
const ApiDisplayCv = (fileName: any) => {
  return api.getDataAsBlob(`${BASE_URL}/download/${fileName}`);
};
const ApiUpdateApplication = (data: any) => {
  return api.putSimple(BASE_URL, data);
};
// ------------------------------- Job Posting ----------------------------------------- //

const ApifetchJobPosting = () => {
  return api.getData(BASE_URL_JOB);
};
export { ApifetchApplication, ApiPostApplication, ApiUpdateApplication, ApifetchJobPosting, ApifetchApplicationById, ApiDownloadCv, ApiDisplayCv };
