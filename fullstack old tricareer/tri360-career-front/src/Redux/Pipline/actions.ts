// constants
import { Pipline } from '../../helpers/model/Pipline';
import { PiplineActionTypes } from './constants';

export type PiplineActionType = {
  type:
    | PiplineActionTypes.PIPLINE_RESPONSE_SUCCESS
    | PiplineActionTypes.PIPLINE_RESPONSE_ERROR
    | PiplineActionTypes.FETCH_PIPLINE
    | PiplineActionTypes.PUT_PIPLINE
    | PiplineActionTypes.FETCH_PIPLINE_BY_ID
    | PiplineActionTypes.DELEETE_PIPLINE
    | PiplineActionTypes.POST_PIPLINE;
  payload: {} | string;
};

// common success
export const PiplineResponseSuccess = (actionType: string, data: any, msg?: string): PiplineActionType => ({
  type: PiplineActionTypes.PIPLINE_RESPONSE_SUCCESS,
  payload: { actionType, data, msg },
});
// common error
export const PiplineResponseError = (actionType: string, error: string): PiplineActionType => ({
  type: PiplineActionTypes.PIPLINE_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchPipline = (): PiplineActionType => ({
  type: PiplineActionTypes.FETCH_PIPLINE,
  payload: {},
});
export const fetchPiplineById = (idPipline: number): PiplineActionType => ({
  type: PiplineActionTypes.FETCH_PIPLINE_BY_ID,
  payload: idPipline,
});
export const DeletePipline = (idPipline: number): PiplineActionType => ({
  type: PiplineActionTypes.DELEETE_PIPLINE,
  payload: idPipline,
});
export const PostPipline = (data: Pipline): PiplineActionType => ({
  type: PiplineActionTypes.POST_PIPLINE,
  payload: data,
});
export const PutPipline = (data: Pipline): PiplineActionType => ({
  type: PiplineActionTypes.PUT_PIPLINE,
  payload: data,
});
