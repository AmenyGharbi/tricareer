import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { UserResponseError, UserResponseSuccess } from './actions'; // Assurez-vous que ces actions sont correctement importées depuis votre fichier actions
import { UserActionTypes } from './constants';
import { ApiFetchUsers, ApiFetchUserById, ApiPostUser, ApiUpdateUser, ApiDeleteUser, ApiFetchUserByRoleId } from '../../helpers/api/Users';
import { SuccessMsg } from '../../helpers/model/enum/crud.enum';

type UsersData = {
  payload: any;
  type: string;
};

// Worker saga: fetch users
function* fetchUsersSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchUsers);
    const users = response.data;

    yield put(UserResponseSuccess(UserActionTypes.FETCH_USERS, users));
  } catch (error: any) {
    yield put(UserResponseError(UserActionTypes.FETCH_USERS, error));
  }
}

// Worker saga: fetch user by ID
function* fetchUserByIdSaga({ payload }: UsersData): SagaIterator {
  try {
    const response = yield call(ApiFetchUserById, payload);
    const user = response.data;
    yield put(UserResponseSuccess(UserActionTypes.FETCH_USER_BY_ID, user));
  } catch (error: any) {
    console.error('Error fetching user by ID:', error);
    yield put(UserResponseError(UserActionTypes.FETCH_USER_BY_ID, error));
  }
}

function* fetchUserByRoleIdSaga({ payload }: UsersData): SagaIterator {
  try {
    const response = yield call(ApiFetchUserByRoleId, payload);
    const user = response.data;

    yield put(UserResponseSuccess(UserActionTypes.FETCH_USERS_BY_ROLE, user));
  } catch (error: any) {
    yield put(UserResponseError(UserActionTypes.FETCH_USERS_BY_ROLE, error));
  }
}

// Worker saga: post user
function* postUserSaga({ payload }: UsersData): SagaIterator {
  try {
    const response = yield call(ApiPostUser, payload);
    const rep = response.data;
    yield put(UserResponseSuccess(UserActionTypes.ADD_USER, response.data, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(UserResponseError(UserActionTypes.ADD_USER, error));
  }
}

// Worker saga: update user
function* updateUserSaga({ payload }: UsersData): SagaIterator {
  try {
    const response = yield call(ApiUpdateUser, payload);
    const rep = response.data;
    yield put(UserResponseSuccess(UserActionTypes.UPDATE_USER, response.data, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(UserResponseError(UserActionTypes.UPDATE_USER, error));
  }
}

// Worker saga: delete user
function* deleteUserSaga({ payload }: UsersData): SagaIterator {
  try {
    const response = yield call(ApiDeleteUser, payload);
    const rep = response.data;
    yield put(UserResponseSuccess(UserActionTypes.DELETE_USER, response.data, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(UserResponseError(UserActionTypes.DELETE_USER, error));
  }
}

// Watcher sagas
export function* watchFetchUsers() {
  yield takeEvery(UserActionTypes.FETCH_USERS, fetchUsersSaga);
}

export function* watchFetchUserById() {
  yield takeEvery(UserActionTypes.FETCH_USER_BY_ID, fetchUserByIdSaga);
}

export function* watchFetchUserByRoleId() {
  yield takeEvery(UserActionTypes.FETCH_USERS_BY_ROLE, fetchUserByRoleIdSaga);
}

export function* watchPostUser() {
  yield takeEvery(UserActionTypes.ADD_USER, postUserSaga);
}

export function* watchUpdateUser() {
  yield takeEvery(UserActionTypes.UPDATE_USER, updateUserSaga);
}

export function* watchDeleteUser() {
  yield takeEvery(UserActionTypes.DELETE_USER, deleteUserSaga);
}

// Root saga
function* userSaga() {
  yield all([fork(watchFetchUsers), fork(watchFetchUserById), fork(watchPostUser), fork(watchUpdateUser), fork(watchDeleteUser), fork(watchFetchUserByRoleId)]);
}

export default userSaga;
