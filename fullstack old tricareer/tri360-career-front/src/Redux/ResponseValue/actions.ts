// constants
import { ReponseValueActionTypes } from './constants';

export type ReponseValueActionType = {
  type:
    | ReponseValueActionTypes.REPONSEVALUE_RESPONSE_SUCCESS
    | ReponseValueActionTypes.REPONSEVALUE_RESPONSE_ERROR
    | ReponseValueActionTypes.FETCH_REPONSEVALUE
    | ReponseValueActionTypes.POST_REPONSEVALUE;
  payload: {} | string;
};

export const ReponseValueResponseSuccess = (actionType: string, data: any | {}): ReponseValueActionType => ({
  type: ReponseValueActionTypes.REPONSEVALUE_RESPONSE_SUCCESS,
  payload: { actionType, data },
});
// common error
export const ReponseValueResponseError = (actionType: string, error: string): ReponseValueActionType => ({
  type: ReponseValueActionTypes.REPONSEVALUE_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchREPONSEVALUEsByidApp = (idApp: any): ReponseValueActionType => ({
  type: ReponseValueActionTypes.FETCH_REPONSEVALUE,
  payload: { idApp },
});

export const PostREPONSEVALUEAction = (data: any): ReponseValueActionType => ({
  type: ReponseValueActionTypes.POST_REPONSEVALUE,
  payload: { data },
});
