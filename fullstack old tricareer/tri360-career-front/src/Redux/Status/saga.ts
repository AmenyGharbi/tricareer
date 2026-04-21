import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { StatusResponseError, StatusResponseSuccess } from './actions'; // Assurez-vous que ces actions sont correctement importées depuis votre fichier actions
import { StatusActionTypes } from './constants';
import { ApiFetchStatuses, ApiFetchStatusById, ApiPostStatus, ApiUpdateStatus, ApiDeleteStatus } from '../../helpers/api/Status';

import { SuccessMsg } from '../../helpers/model/enum/crud.enum';

type StatusData = {
  payload: any;
  type: string;
};

// Worker saga: fetch statuses
function* fetchStatusesSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchStatuses);
    const statuses = response.data;

    yield put(StatusResponseSuccess(StatusActionTypes.FETCH_STATUSES, statuses));
  } catch (error: any) {
    yield put(StatusResponseError(StatusActionTypes.FETCH_STATUSES, error));
  }
}

// Worker saga: fetch status by ID
function* fetchStatusByIdSaga({ payload }: StatusData): SagaIterator {
  try {
    const response = yield call(ApiFetchStatusById, payload.statusId);
    const status = response.data;
    yield put(StatusResponseSuccess(StatusActionTypes.FETCH_STATUS_BY_ID, status));
  } catch (error: any) {
    yield put(StatusResponseError(StatusActionTypes.FETCH_STATUS_BY_ID, error));
  }
}

// Worker saga: post status
function* postStatusSaga({ payload }: StatusData): SagaIterator {
  try {
    const response = yield call(ApiPostStatus, payload);
    const rep = response.data; // Ajustez en fonction de la structure de votre réponse API
    yield put(StatusResponseSuccess(StatusActionTypes.POST_STATUS, rep, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(StatusResponseError(StatusActionTypes.POST_STATUS, error));
  }
}

// Worker saga: update status
function* updateStatusSaga({ payload }: StatusData): SagaIterator {
  try {
    const response = yield call(ApiUpdateStatus, payload);
    const rep = response.data; // Ajustez en fonction de la structure de votre réponse API
    yield put(StatusResponseSuccess(StatusActionTypes.PUT_STATUS, rep, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(StatusResponseError(StatusActionTypes.PUT_STATUS, error));
  }
}

// Worker saga: delete status
function* deleteStatusSaga({ payload }: StatusData): SagaIterator {
  try {
    const response = yield call(ApiDeleteStatus, payload);
    const rep = response.data;
    yield put(StatusResponseSuccess(StatusActionTypes.DELETE_STATUS, rep, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(StatusResponseError(StatusActionTypes.DELETE_STATUS, error));
  }
}

// Watcher sagas
export function* watchFetchStatuses() {
  yield takeEvery(StatusActionTypes.FETCH_STATUSES, fetchStatusesSaga);
}

export function* watchFetchStatusById() {
  yield takeEvery(StatusActionTypes.FETCH_STATUS_BY_ID, fetchStatusByIdSaga);
}

export function* watchPostStatus() {
  yield takeEvery(StatusActionTypes.POST_STATUS, postStatusSaga);
}

export function* watchUpdateStatus() {
  yield takeEvery(StatusActionTypes.PUT_STATUS, updateStatusSaga);
}

export function* watchDeleteStatus() {
  yield takeEvery(StatusActionTypes.DELETE_STATUS, deleteStatusSaga);
}

// Root saga
function* statusSaga() {
  yield all([fork(watchFetchStatuses), fork(watchFetchStatusById), fork(watchPostStatus), fork(watchUpdateStatus), fork(watchDeleteStatus)]);
}

export default statusSaga;
