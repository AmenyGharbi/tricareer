import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';

import { APICore, keycloak } from '../../helpers/api/apiCore';
import { authApiResponseSuccess, authApiResponseError } from './actions';
import { AuthActionTypes } from './constants';

const api = new APICore();

/**
 * INIT_AUTH
 * Hydrate Redux depuis Keycloak après initialisation.
 */
function* initAuth(): SagaIterator {
  const user = api.getCurrentUserInfo();
  console.log('INIT_AUTH - user from Keycloak : ', user);
  try {
    if (keycloak.authenticated) {
      // const user = api.getCurrentUserInfo();
      // console.log('INIT_AUTH - user from Keycloak : ', user);
      yield put(authApiResponseSuccess(AuthActionTypes.INIT_AUTH, user));
    } else {
      yield put(authApiResponseSuccess(AuthActionTypes.INIT_AUTH, null));
    }
  } catch (e: any) {
    yield put(authApiResponseError(AuthActionTypes.INIT_AUTH, e?.message || 'init auth error'));
  }
}

/**
 * LOGIN_USER
 * Délègue à Keycloak.
 */
function* login(): SagaIterator {
  try {
    yield call([keycloak, keycloak.login]); // redirect KC
  } catch (e: any) {
    yield put(authApiResponseError(AuthActionTypes.LOGIN_USER, e?.message || 'login error'));
  }
}

/**
 * LOGOUT_USER
 */
function* logout(): SagaIterator {
  try {
    yield call([keycloak, keycloak.logout], {
      redirectUri: window.location.origin + '/home',
    } as any);

    yield put(authApiResponseSuccess(AuthActionTypes.LOGOUT_USER, null));
  } catch (e: any) {
    yield put(authApiResponseError(AuthActionTypes.LOGOUT_USER, e?.message || 'logout error'));
  }
}

/**
 * SIGNUP_USER
 */
function* signup(): SagaIterator {
  try {
    yield call([keycloak, keycloak.register]); // écran register KC
    yield put(authApiResponseSuccess(AuthActionTypes.SIGNUP_USER, null));
  } catch (e: any) {
    yield put(authApiResponseError(AuthActionTypes.SIGNUP_USER, e?.message || 'signup error'));
  }
}

/**
 * FORGOT_PASSWORD
 */
function* forgotPassword(): SagaIterator {
  try {
    yield call([keycloak, keycloak.login], { action: 'UPDATE_PASSWORD' } as any);
    yield put(authApiResponseSuccess(AuthActionTypes.FORGOT_PASSWORD, null));
  } catch (e: any) {
    yield put(authApiResponseError(AuthActionTypes.FORGOT_PASSWORD, e?.message || 'forgot password error'));
  }
}

// watchers
export function* watchInitAuth() {
  yield takeEvery(AuthActionTypes.INIT_AUTH, initAuth);
}
export function* watchLoginUser() {
  yield takeEvery(AuthActionTypes.LOGIN_USER, login);
}
export function* watchLogout() {
  yield takeEvery(AuthActionTypes.LOGOUT_USER, logout);
}
export function* watchSignup() {
  yield takeEvery(AuthActionTypes.SIGNUP_USER, signup);
}
export function* watchForgotPassword() {
  yield takeEvery(AuthActionTypes.FORGOT_PASSWORD, forgotPassword);
}

// root saga
function* authSaga() {
  yield all([fork(watchInitAuth), fork(watchLoginUser), fork(watchLogout), fork(watchSignup), fork(watchForgotPassword)]);
}

export default authSaga;
