import { APICore } from "./apiCore";


const api = new APICore()

const BASE_URL = "/api/ResponseValue"

const PostResponseValue=(data : any)=>{
    return api.create(BASE_URL , data)
}
const FetchResponseValueByIdApplication=(data : any)=>{
    return api.getById(BASE_URL , data)
}
export {
    PostResponseValue,
    FetchResponseValueByIdApplication
}