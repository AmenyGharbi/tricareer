import { Comment } from '../model';
import { APICore } from './apiCore';

const api = new APICore();
const BASE_URL = '/api/comment';

// Fetch all comments
const ApiFetchcomments = () => {
  return api.getData(BASE_URL);
};

// Fetch a comment by ID
const ApiFetchcommentById = (id: number) => {
  return api.getById(BASE_URL, id);
};

// Add a new comment
const ApiPostcomment = (data: Comment) => {
  return api.create(BASE_URL, data);
};

// Update an existing comment
const ApiUpdatecomment = (data: Comment) => {
  return api.putSimple(BASE_URL, data);
};

// Delete a comment by ID
const ApiDeletecomment = (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

const ApiGetCommentByRecruitmentProcessId = (id: number) => {
  return api.getById(BASE_URL + '/ByRecruitmentProcessId', id);
};

export { ApiFetchcomments, ApiFetchcommentById, ApiPostcomment, ApiUpdatecomment, ApiDeletecomment, ApiGetCommentByRecruitmentProcessId };
