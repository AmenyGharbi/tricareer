import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { RoleResponseError, RoleResponseSuccess } from './actions';
import { RoleActionTypes } from './constants';
import { ApiFetchRoles, ApiFetchRoleById, ApiPostRole, ApiUpdateRole, ApiDeleteRole } from '../../helpers/api/Role';
import { SuccessMsg } from '../../helpers/model/enum/crud.enum';

type RoleData = {
  payload: any;
  type: string;
};

// Worker saga: fetch roles
function* fetchRolesSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchRoles);
    yield put(RoleResponseSuccess(RoleActionTypes.FETCH_ROLES, response.data));
  } catch (error: any) {
    yield put(RoleResponseError(RoleActionTypes.FETCH_ROLES, error));
  }
}

// Worker saga: fetch role by ID
function* fetchRoleByIdSaga({ payload }: RoleData): SagaIterator {
  try {
    const response = yield call(ApiFetchRoleById, payload);
    yield put(RoleResponseSuccess(RoleActionTypes.FETCH_ROLE_BY_ID, response.data));
  } catch (error: any) {
    yield put(RoleResponseError(RoleActionTypes.FETCH_ROLE_BY_ID, error));
  }
}

// Worker saga: post role
function* postRoleSaga({ payload }: RoleData): SagaIterator {
  try {
    const response = yield call(ApiPostRole, payload);
    yield put(RoleResponseSuccess(RoleActionTypes.POST_ROLE, response.data, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(RoleResponseError(RoleActionTypes.POST_ROLE, error));
  }
}

// Worker saga: update role
function* updateRoleSaga({ payload }: RoleData): SagaIterator {
  try {
    const response = yield call(ApiUpdateRole, payload);
    yield put(RoleResponseSuccess(RoleActionTypes.PUT_ROLE, response.data, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(RoleResponseError(RoleActionTypes.PUT_ROLE, error));
  }
}

// Worker saga: delete role
function* deleteRoleSaga({ payload }: RoleData): SagaIterator {
  try {
    const response = yield call(ApiDeleteRole, payload);

    yield put(RoleResponseSuccess(RoleActionTypes.DELETE_ROLE, response.data, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(RoleResponseError(RoleActionTypes.DELETE_ROLE, error));
  }
}

// Watcher sagas
export function* watchFetchRoles() {
  yield takeEvery(RoleActionTypes.FETCH_ROLES, fetchRolesSaga);
}

export function* watchFetchRoleById() {
  yield takeEvery(RoleActionTypes.FETCH_ROLE_BY_ID, fetchRoleByIdSaga);
}

export function* watchPostRole() {
  yield takeEvery(RoleActionTypes.POST_ROLE, postRoleSaga);
}

export function* watchUpdateRole() {
  yield takeEvery(RoleActionTypes.PUT_ROLE, updateRoleSaga);
}

export function* watchDeleteRole() {
  yield takeEvery(RoleActionTypes.DELETE_ROLE, deleteRoleSaga);
}

// Root saga
function* roleSaga() {
  yield all([fork(watchFetchRoles), fork(watchFetchRoleById), fork(watchPostRole), fork(watchUpdateRole), fork(watchDeleteRole)]);
}

export default roleSaga;
