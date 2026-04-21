import { Status } from '../../helpers/model/Status';
import { StatusActionTypes } from './constants';

export type StatusActionType = {
  type:
    | StatusActionTypes.STATUS_RESPONSE_SUCCESS
    | StatusActionTypes.STATUS_RESPONSE_ERROR
    | StatusActionTypes.FETCH_STATUSES
    | StatusActionTypes.FETCH_STATUS_BY_ID
    | StatusActionTypes.POST_STATUS
    | StatusActionTypes.PUT_STATUS
    | StatusActionTypes.DELETE_STATUS;
  payload: {} | string;
};

// common success
export const StatusResponseSuccess = (actionType: string, data: any, msg?: string): StatusActionType => ({
  type: StatusActionTypes.STATUS_RESPONSE_SUCCESS,
  payload: { actionType, data, msg: msg },
});
// common error
export const StatusResponseError = (actionType: string, error: string): StatusActionType => ({
  type: StatusActionTypes.STATUS_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchStatuses = (): StatusActionType => ({
  type: StatusActionTypes.FETCH_STATUSES,
  payload: {},
});

export const fetchStatusById = (statusId: number): StatusActionType => ({
  type: StatusActionTypes.FETCH_STATUS_BY_ID,
  payload: { statusId },
});

export const postStatus = (data: Status): StatusActionType => ({
  type: StatusActionTypes.POST_STATUS,
  payload: data,
});

export const putStatus = (data: Status): StatusActionType => ({
  type: StatusActionTypes.PUT_STATUS,
  payload: data,
});

export const deleteStatus = (statusId: number): StatusActionType => ({
  type: StatusActionTypes.DELETE_STATUS,
  payload: statusId,
});
