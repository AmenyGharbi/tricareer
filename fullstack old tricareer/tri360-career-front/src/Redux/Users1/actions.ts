// constants
import { UsersActionTypes } from './constants';

export type UsersActionType = {
    type:
    | UsersActionTypes.USERS_RESPONSE_SUCCESS
    | UsersActionTypes.USERS_RESPONSE_ERROR
    | UsersActionTypes.FETCH_USERS_BYROLE
    payload: {} | string;
};



export const UsersResponseSuccess = (actionType: string, data: any | {}): UsersActionType => ({
    type: UsersActionTypes.USERS_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const UsersResponseError = (actionType: string, error: string): UsersActionType => ({
    type: UsersActionTypes.USERS_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const fetchUsersbYrOLEid = (RoleId : any): UsersActionType => ({
    type: UsersActionTypes.FETCH_USERS_BYROLE,
    payload: {RoleId},
});

