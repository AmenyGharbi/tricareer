import { APICore } from "./apiCore";


const api = new APICore()

const BASE_URL = "/api/RecruitementProcess"

const PostRecrutementProcess=(data : any)=>{
    return api.create(BASE_URL , data)
}
const PutRecrutementProcess=(data : any)=>{
    return api.update(`${BASE_URL}/newDate` , data)
}
const GetRecrutementProcess=()=>{
    return api.getData(BASE_URL)
}
const GetlastRecrutementProcessByIdApp=(IdApp : number)=>{
    return api.getById(`${BASE_URL}/LastRecPocess` , IdApp)
}
const GetRecrutementById=(IdApp : number)=>{
    return api.getById(`${BASE_URL}/getApplicationProcessByApplicationId` , IdApp)
}
export {
    PostRecrutementProcess,
    GetRecrutementProcess,
    GetlastRecrutementProcessByIdApp,
    GetRecrutementById,
    PutRecrutementProcess
}