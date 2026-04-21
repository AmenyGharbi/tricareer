// actions.ts
import { User } from '../../helpers/model/User';
import { UserActionTypes } from './constants';

export type UserActionType = {
  type:
    | UserActionTypes.USER_RESPONSE_SUCCESS
    | UserActionTypes.USER_RESPONSE_ERROR
    | UserActionTypes.FETCH_USERS
    | UserActionTypes.FETCH_USER_BY_ID
    | UserActionTypes.FETCH_USERS_BY_ROLE
    | UserActionTypes.ADD_USER
    | UserActionTypes.UPDATE_USER
    | UserActionTypes.DELETE_USER;
  payload: {} | string;
};

// common success
export const UserResponseSuccess = (actionType: string, data: any, msg?: string): UserActionType => ({
  type: UserActionTypes.USER_RESPONSE_SUCCESS,
  payload: { actionType, data, msg: msg },
});

// common error
export const UserResponseError = (actionType: string, error: string): UserActionType => ({
  type: UserActionTypes.USER_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchUsers = (): UserActionType => ({
  type: UserActionTypes.FETCH_USERS,
  payload: {},
});

export const fetchUserById = (userId: number): UserActionType => ({
  type: UserActionTypes.FETCH_USER_BY_ID,
  payload: userId,
});

export const fetchUsersByRole = (roleId: number): UserActionType => ({
  type: UserActionTypes.FETCH_USERS_BY_ROLE,
  payload: roleId,
});

export const addUser = (data: User): UserActionType => ({
  type: UserActionTypes.ADD_USER,
  payload: data,
});

export const updateUser = (data: User): UserActionType => ({
  type: UserActionTypes.UPDATE_USER,
  payload: data,
});

export const deleteUser = (userId: number): UserActionType => ({
  type: UserActionTypes.DELETE_USER,
  payload: userId,
});
