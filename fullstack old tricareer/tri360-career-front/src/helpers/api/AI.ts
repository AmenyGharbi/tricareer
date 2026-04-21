import axios from "axios";
import { APICore } from "./apiCore";

const api = new APICore();

const baseURL = "http://127.0.0.1:8000/api/compare-cv/"

const postCv=(data : any)=>{
    return axios.post(baseURL , data)
    .then(response => {
        return response
    })
    .catch(error=> {

        let message;
        
        switch (error.response.status) {
            case 401:
                message = 'Invalid credentials';
                break;
            case 403:
                message = 'Access Forbidden';
                break;
            case 404:
                message = 'Sorry! the data you are looking for could not be found';
                break;
            default: {
                message =
                    error.response && error.response.data ? error.response.data['message'] : error.message || error;
            }
        }
        return Promise.reject(message);
    })
}

const urlBase = "/api/Ais"
const ApiFetchAiResult=()=>{
    return api.getData(urlBase)
}
export {
    postCv,
    ApiFetchAiResult
}