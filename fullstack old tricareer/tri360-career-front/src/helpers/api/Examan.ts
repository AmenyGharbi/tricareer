import { APICore } from './apiCore';

const api = new APICore();

const BASE_URL_D = '/api/DetailsExamans';

const BASE_URL = '/api/Examans';

const ApiFetchExaman = () => {
  return api.getData(BASE_URL);
};
const ApiFetchExamanById = (id: number) => {
  return api.getById(BASE_URL, id);
};
const ApiPostExaman = (data: any) => {
  return api.create(BASE_URL, data);
};
const ApiPutExaman = (data: any) => {
  return api.putSimple(BASE_URL, data);
};
const ApiDeleteExaman = (id: any) => {
  return api.delete(`${BASE_URL}/${id}`);
};
const PostDataExamanwithQuestions = (DataExaman: any) => {
  return api.create(`${BASE_URL_D}/AddExamanWithQuestions`, DataExaman);
};
const PostDetailExaman = async (DetailExaman: any) => {
  const response = await api.create(BASE_URL_D, DetailExaman);
  return response;
};
const DeleteSectionDetailExaman = async (data: any) => {
  const response = await api.deletesimple(`${BASE_URL_D}/SectionFromExaman`, data);
  return response;
};
const DeleteQuestionDetailExaman = async (data: any) => {
  const response = await api.deletesimple(`${BASE_URL_D}/QuestionFromExaman`, data);
  return response;
};
export { ApiFetchExaman, ApiFetchExamanById, ApiPostExaman, ApiPutExaman, ApiDeleteExaman, PostDataExamanwithQuestions, PostDetailExaman, DeleteSectionDetailExaman, DeleteQuestionDetailExaman };
