// constants
import { ApplicationActionTypes } from './constants';

export type ApplicationActionType = {
  type:
    | ApplicationActionTypes.APPLICATION_RESPONSE_SUCCESS
    | ApplicationActionTypes.APPLICATION_RESPONSE_ERROR
    | ApplicationActionTypes.FETCH_APPLICATION
    | ApplicationActionTypes.FETCH_APPLICATION_BY_ID
    | ApplicationActionTypes.PUT_APPLICATION
    | ApplicationActionTypes.FETCH_JOBPOSTING
    | ApplicationActionTypes.DOWNLOAD_CV
    | ApplicationActionTypes.DISPALY_CV
    | ApplicationActionTypes.DISPALY_CV_RESET
    | ApplicationActionTypes.POST_APPLICATION;
  payload: {} | string;
};

// common success
export const ApplicationResponseSuccess = (actionType: string, data: any | {}): ApplicationActionType => ({
  type: ApplicationActionTypes.APPLICATION_RESPONSE_SUCCESS,
  payload: { actionType, data },
});
// common error
export const ApplicationResponseError = (actionType: string, error: string): ApplicationActionType => ({
  type: ApplicationActionTypes.APPLICATION_RESPONSE_ERROR,
  payload: { actionType, error },
});
export const fetchApplicationByid = (id: any): ApplicationActionType => ({
  type: ApplicationActionTypes.FETCH_APPLICATION_BY_ID,
  payload: { id },
});
export const fetchApplication = (): ApplicationActionType => ({
  type: ApplicationActionTypes.FETCH_APPLICATION,
  payload: {},
});
export const PostApplication = (data: any): ApplicationActionType => ({
  type: ApplicationActionTypes.POST_APPLICATION,
  payload: data,
});
export const DownloadCVaCTION = (data: any): ApplicationActionType => ({
  type: ApplicationActionTypes.DOWNLOAD_CV,
  payload: data,
});
export const DisplayCVACTION = (data: any): ApplicationActionType => ({
  type: ApplicationActionTypes.DISPALY_CV,
  payload: data,
});
export const resetcvurl = (): ApplicationActionType => ({
  type: ApplicationActionTypes.DISPALY_CV_RESET,
  payload: {},
});
export const PutApplication = (data: any): ApplicationActionType => ({
  type: ApplicationActionTypes.PUT_APPLICATION,
  payload: data,
});

// ------------------------------------------ Job Posting ------------------------------------------------ //

export const AfetchJobPosting = () => ({
  type: ApplicationActionTypes.FETCH_JOBPOSTING,
});
