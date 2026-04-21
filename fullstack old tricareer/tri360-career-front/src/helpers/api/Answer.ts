import { APICore } from "./apiCore";

const api = new APICore();

const BASE_URL  = '/api/Answers';

// const fetchAnswers =()=>{
//     return api.getData(BASE_URL);
// }

const fetchAnswersByidQuestion=(Questionid : any)=>{
    return api.getById(`${BASE_URL}/GetAnswersByQuestionId` , Questionid);
} 
const DeleteAnswersByid=(Ansid : any)=>{
    return api.delete(`${BASE_URL}/${Ansid}`);
} 
const ApiPostAnswer=(data : any)=>{
    return api.create(BASE_URL , data);
}
export {
    fetchAnswersByidQuestion,
    DeleteAnswersByid,
    ApiPostAnswer
}