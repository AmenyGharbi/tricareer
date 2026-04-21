import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { PiplineResponseError, PiplineResponseSuccess } from './actions';
import { PiplineActionTypes } from './constants';
import { ApiFetchPiplines, ApiFetchPiplineById, ApiPostPipline, ApiUpdatePipline, ApiDeletePipline } from '../../helpers/api/Pipline';

import { SagaIterator } from '@redux-saga/core';
import { SuccessMsg } from '../../helpers/model/enum/crud.enum';

type PiplineData = {
  payload: any;
  type: string;
};

// Worker saga: fetch Piplines
function* fetchPiplinesSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchPiplines);
    yield put(PiplineResponseSuccess(PiplineActionTypes.FETCH_PIPLINE, response.data));
  } catch (error: any) {
    yield put(PiplineResponseError(PiplineActionTypes.FETCH_PIPLINE, error));
  }
}

// Worker saga: fetch Pipline by ID
function* fetchPiplineByIdSaga({ payload }: PiplineData): SagaIterator {
  try {
    const response = yield call(ApiFetchPiplineById, payload);
    yield put(PiplineResponseSuccess(PiplineActionTypes.FETCH_PIPLINE_BY_ID, response.data));
  } catch (error: any) {
    yield put(PiplineResponseError(PiplineActionTypes.FETCH_PIPLINE_BY_ID, error));
  }
}

// Worker saga: post Pipline
function* postPiplineSaga({ payload }: PiplineData): SagaIterator {
  try {
    const response = yield call(ApiPostPipline, payload);
    yield put(PiplineResponseSuccess(PiplineActionTypes.POST_PIPLINE, response.data, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(PiplineResponseError(PiplineActionTypes.POST_PIPLINE, error));
  }
}

// Worker saga: update Pipline
function* updatePiplineSaga({ payload }: PiplineData): SagaIterator {
  try {
    const response = yield call(ApiUpdatePipline, payload);

    yield put(PiplineResponseSuccess(PiplineActionTypes.PUT_PIPLINE, response.data, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(PiplineResponseError(PiplineActionTypes.PUT_PIPLINE, error));
  }
}

// Worker saga: delete Pipline
function* deletePiplineSaga({ payload }: PiplineData): SagaIterator {
  try {
    const response = yield call(ApiDeletePipline, payload);

    yield put(PiplineResponseSuccess(PiplineActionTypes.DELEETE_PIPLINE, response.data, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(PiplineResponseError(PiplineActionTypes.DELEETE_PIPLINE, error));
  }
}

export function* watchFetchPiplines() {
  yield takeEvery(PiplineActionTypes.FETCH_PIPLINE, fetchPiplinesSaga);
}

export function* watchFetchPiplineById() {
  yield takeEvery(PiplineActionTypes.FETCH_PIPLINE_BY_ID, fetchPiplineByIdSaga);
}

export function* watchPostPipline() {
  yield takeEvery(PiplineActionTypes.POST_PIPLINE, postPiplineSaga);
}

export function* watchUpdatePipline() {
  yield takeEvery(PiplineActionTypes.PUT_PIPLINE, updatePiplineSaga);
}

export function* watchDeletePipline() {
  yield takeEvery(PiplineActionTypes.DELEETE_PIPLINE, deletePiplineSaga);
}

// Root saga

// Root saga
function* PiplineSaga() {
  yield all([fork(watchFetchPiplines), fork(watchFetchPiplineById), fork(watchPostPipline), fork(watchUpdatePipline), fork(watchDeletePipline)]);
}

export default PiplineSaga;
