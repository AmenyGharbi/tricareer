import { APICore } from "./apiCore";


const api = new APICore()

const BASE_URL = "/api/Historiques"

const PostHistApp=(data : any)=>{
    return api.create(BASE_URL , data)
}
const getAllHistOfApplication=(idapp : any)=>{
    return api.getById(`${BASE_URL}/lasthistbyidapp` ,idapp)
}

export {
    PostHistApp,
    getAllHistOfApplication
}