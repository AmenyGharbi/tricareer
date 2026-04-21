import { AuthActionTypes } from './constants';

export type UserData = {
  id?: string;
  email?: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  roles?: string[];
};

export type AuthActionType = {
  type:
    | AuthActionTypes.API_RESPONSE_SUCCESS
    | AuthActionTypes.API_RESPONSE_ERROR
    | AuthActionTypes.FORGOT_PASSWORD
    | AuthActionTypes.FORGOT_PASSWORD_CHANGE
    | AuthActionTypes.LOGIN_USER
    | AuthActionTypes.LOGOUT_USER
    | AuthActionTypes.RESET
    | AuthActionTypes.SIGNUP_USER
    | AuthActionTypes.INIT_AUTH;
  payload?: any;
};

// common success
export const authApiResponseSuccess = (actionType: string, data: UserData | null): AuthActionType => ({
  type: AuthActionTypes.API_RESPONSE_SUCCESS,
  payload: { actionType, data },
});

// common error
export const authApiResponseError = (actionType: string, error: string): AuthActionType => ({
  type: AuthActionTypes.API_RESPONSE_ERROR,
  payload: { actionType, error },
});

// ✅ Keycloak login
export const loginUser = (): AuthActionType => ({
  type: AuthActionTypes.LOGIN_USER,
});

// ✅ Keycloak logout
export const logoutUser = (): AuthActionType => ({
  type: AuthActionTypes.LOGOUT_USER,
});

// ✅ Keycloak register
export const signupUser = (): AuthActionType => ({
  type: AuthActionTypes.SIGNUP_USER,
});

// ✅ Reset password via Keycloak
export const forgotPassword = (): AuthActionType => ({
  type: AuthActionTypes.FORGOT_PASSWORD,
});

// ✅ Hydrate redux depuis Keycloak après init
export const initAuth = (): AuthActionType => ({
  type: AuthActionTypes.INIT_AUTH,
});

export const resetAuth = (): AuthActionType => ({
  type: AuthActionTypes.RESET,
});
