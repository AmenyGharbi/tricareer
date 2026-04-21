// constants
import { RecProcessActionTypes } from './constants';

export type RecProcessActionType = {
    type:
    | RecProcessActionTypes.RECPROCESS_RESPONSE_SUCCESS
    | RecProcessActionTypes.RECPROCESS_RESPONSE_ERROR
    | RecProcessActionTypes.FETCH_RECPROCESS
    | RecProcessActionTypes.FETCH_ALL_RECPROCESS
    | RecProcessActionTypes.PUT_RECPROCESS
    | RecProcessActionTypes.FETCH_RECPROCESS_BY_ID
    | RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP
    | RecProcessActionTypes.PUT_RECPROCESS_DATE
    | RecProcessActionTypes.POST_RECPROCESS;
    payload: {} | string;
};



// common success
export const RecProcessResponseSuccess = (actionType: string, data: any | {}): RecProcessActionType => ({
    type: RecProcessActionTypes.RECPROCESS_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const RecProcessResponseError = (actionType: string, error: string): RecProcessActionType => ({
    type: RecProcessActionTypes.RECPROCESS_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const fetchRecProcess = (): RecProcessActionType => ({
    type: RecProcessActionTypes.FETCH_RECPROCESS,
    payload: {},
});
export const fetchAllRecProcess = (): RecProcessActionType => ({
    type: RecProcessActionTypes.FETCH_ALL_RECPROCESS,
    payload: {},
});
export const EditRecProcessDate = (data :any): RecProcessActionType => ({
    type: RecProcessActionTypes.PUT_RECPROCESS_DATE,
    payload: {data},
});
export const fetchRecProcessByIdapp = (idapp : number): RecProcessActionType => ({
    type: RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP,
    payload: {idapp},
});
export const fetchRecProcessById = (idapp : number): RecProcessActionType => ({
    type: RecProcessActionTypes.FETCH_RECPROCESS_BY_ID,
    payload: {idapp},
});
export const PostRecProcess = (data : any): RecProcessActionType => ({
    type: RecProcessActionTypes.POST_RECPROCESS,
    payload: data,
});
export const PutRecProcess = (data : any): RecProcessActionType => ({
    type: RecProcessActionTypes.PUT_RECPROCESS,
    payload: data,
});
