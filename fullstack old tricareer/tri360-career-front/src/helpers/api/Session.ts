import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL = '/api/Sessions';

const PostSession = (data: any) => {
  return api.create(BASE_URL, data);
};
const getsessions = () => {
  return api.getData(BASE_URL);
};
const getSessionById = (idSession: any) => {
  return api.getById(BASE_URL, idSession);
};
const getSessionByAppId = (idSession: any) => {
  return api.getById(`${BASE_URL}/byappid`, idSession);
};
const PutSession = (Session: any) => {
  return api.putSimple(`${BASE_URL}`, Session);
};

const GetResponseDetailWithScoreByIdSession = (encrptid: string) => {
  return api.getById(`${BASE_URL}/details`, encrptid);
};

const GetSessionAllByIdApp = (idApp: number) => {
  return api.getById(`${BASE_URL}/GetSessionAllByIdApp`, idApp);
};

const PostNewSessionForSameRecProcess = (data: any) => {
  return api.create(BASE_URL + '/AddNewSessionForSameRecProcess', data);
};

export { PostSession, getSessionById, getSessionByAppId, getsessions, PutSession, GetResponseDetailWithScoreByIdSession, GetSessionAllByIdApp, PostNewSessionForSameRecProcess };
