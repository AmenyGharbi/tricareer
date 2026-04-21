// constants
import {ReponseDetailActionTypes } from './constants';

export type ReponseDetailActionType = {
    type:
    |ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_SUCCESS
    |ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_ERROR
    |ReponseDetailActionTypes.FETCH_RESPONSEDETAIL
    |ReponseDetailActionTypes.POST_RESPONSEDETAIL
    payload: {} | string;
};



export const ReponseDetailResponseSuccess = (actionType: string, data: any | {}):ReponseDetailActionType => ({
    type:ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const ReponseDetailResponseError = (actionType: string, error: string):ReponseDetailActionType => ({
    type:ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const fetchRESPONSEDETAILsByIdapp = (idApp : any):ReponseDetailActionType => ({
    type:ReponseDetailActionTypes.FETCH_RESPONSEDETAIL,
    payload: {idApp},
});

export const PostRESPONSEDETAILAction = (data : any):ReponseDetailActionType => ({
    type:ReponseDetailActionTypes.POST_RESPONSEDETAIL,
    payload: {data},
});