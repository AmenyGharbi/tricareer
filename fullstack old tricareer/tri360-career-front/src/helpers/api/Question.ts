import { APICore } from "./apiCore";

const api = new APICore();

const BASE_URL  = '/api/Questions';

const fetchQuestion =()=>{
    return api.getData(BASE_URL);
}

const fetchQuestionByid=(Questionid : any)=>{
    return api.getById(BASE_URL,Questionid);
} 
const fetchQuestionBysectionid=(idsection : any)=>{
    return api.getById(`${BASE_URL}/byIdSection`,idsection);
} 

const postQuestion=(data : any)=>{
    return api.create(BASE_URL,data);
}
const PostQuestionWithAnswers=(data : any)=>{
    return api.create(`${BASE_URL}/QuestionAndAnswers` , data)
}
const PutQuestionWithAnswers=(data : any)=>{
    return api.update(`${BASE_URL}/QuestionAndAnswersEdit` , data)
}
const putQuestion=(newData : any)=>{
    return api.putSimple(BASE_URL , newData );
}
const ActionDeleteQuestion=(id : any)=>{
    return api.delete(`${BASE_URL}/${id}`)
}
export {
    fetchQuestion,
    fetchQuestionByid,
    postQuestion,
    putQuestion,
    fetchQuestionBysectionid,
    PostQuestionWithAnswers,
    PutQuestionWithAnswers,
    ActionDeleteQuestion
}