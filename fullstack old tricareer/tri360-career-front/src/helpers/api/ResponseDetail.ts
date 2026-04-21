import { APICore } from "./apiCore";


const api = new APICore()

const BASE_URL = "/api/ReponseDetail"

const PostResponseDetail=(data : any)=>{
    return api.create(BASE_URL , data)
}
const FetchResponseDetailByIdApplication=(data : any)=>{
    return api.getById(BASE_URL , data)
}

export {
    PostResponseDetail,
    FetchResponseDetailByIdApplication
}