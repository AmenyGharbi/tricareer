// constants
import { HistAppActionTypes } from './constants';

export type HistAppActionType = {
  type:
    | HistAppActionTypes.HISTAPP_RESPONSE_SUCCESS
    | HistAppActionTypes.HISTAPP_RESPONSE_ERROR
    | HistAppActionTypes.FETCH_HISTAPP
    | HistAppActionTypes.PUT_HISTAPP
    | HistAppActionTypes.FETCH_HISTAPP_BY_ID
    | HistAppActionTypes.POST_HISTAPP;
  payload: {} | string;
};

// common success
export const HistAppResponseSuccess = (actionType: string, data: any | {}): HistAppActionType => ({
  type: HistAppActionTypes.HISTAPP_RESPONSE_SUCCESS,
  payload: { actionType, data },
});
// common error
export const HistAppResponseError = (actionType: string, error: string): HistAppActionType => ({
  type: HistAppActionTypes.HISTAPP_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchHistApp = (): HistAppActionType => ({
  type: HistAppActionTypes.FETCH_HISTAPP,
  payload: {},
});
export const fetchHistAppById = (idapp: number): HistAppActionType => ({
  type: HistAppActionTypes.FETCH_HISTAPP_BY_ID,
  payload: { idapp },
});
export const PostHistApp = (data: any): HistAppActionType => ({
  type: HistAppActionTypes.POST_HISTAPP,
  payload: data,
});
export const PutHistApp = (data: any): HistAppActionType => ({
  type: HistAppActionTypes.PUT_HISTAPP,
  payload: data,
});
