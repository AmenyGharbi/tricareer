// constants
import Role from '../../helpers/model/Role';
import { RoleActionTypes } from './constants';

export type RoleActionType = {
  type:
    | RoleActionTypes.ROLE_RESPONSE_SUCCESS
    | RoleActionTypes.ROLE_RESPONSE_ERROR
    | RoleActionTypes.FETCH_ROLES
    | RoleActionTypes.FETCH_ROLE_BY_ID
    | RoleActionTypes.POST_ROLE
    | RoleActionTypes.PUT_ROLE
    | RoleActionTypes.DELETE_ROLE;
  payload: {} | string;
};

// common success
export const RoleResponseSuccess = (actionType: string, data: any, msg?: string): RoleActionType => ({
  type: RoleActionTypes.ROLE_RESPONSE_SUCCESS,
  payload: { actionType, data, msg: msg },
});

// common error
export const RoleResponseError = (actionType: string, error: string): RoleActionType => ({
  type: RoleActionTypes.ROLE_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchRoles = (): RoleActionType => ({
  type: RoleActionTypes.FETCH_ROLES,
  payload: {},
});

export const fetchRoleById = (roleId: number): RoleActionType => ({
  type: RoleActionTypes.FETCH_ROLE_BY_ID,
  payload: roleId,
});

export const postRole = (role: Role): RoleActionType => ({
  type: RoleActionTypes.POST_ROLE,
  payload: role,
});

export const putRole = (role: Role): RoleActionType => ({
  type: RoleActionTypes.PUT_ROLE,
  payload: role,
});

export const deleteRole = (roleId: number): RoleActionType => ({
  type: RoleActionTypes.DELETE_ROLE,
  payload: roleId,
});
