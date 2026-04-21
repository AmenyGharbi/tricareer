import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { LevelResponseError, LevelResponseSuccess } from './actions';
import { LevelActionTypes } from './constants';
import { ApiFetchLevels, ApiFetchLevelById, ApiPostLevel, ApiUpdateLevel, ApiDeleteLevel } from '../../helpers/api/Level';

import Level from '../../helpers/model/Level';
import { SagaIterator } from '@redux-saga/core';
import { SuccessMsg } from '../../helpers/model/enum/crud.enum';

type LevelData = {
  payload: any;
  type: string;
};

// Worker saga: fetch Levels
function* fetchLevelsSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchLevels);
    yield put(LevelResponseSuccess(LevelActionTypes.FETCH_LEVELS, response.data));
  } catch (error: any) {
    yield put(LevelResponseError(LevelActionTypes.FETCH_LEVELS, error));
  }
}

// Worker saga: fetch Level by ID
function* fetchLevelByIdSaga({ payload }: LevelData): SagaIterator {
  try {
    const response = yield call(ApiFetchLevelById, payload);
    yield put(LevelResponseSuccess(LevelActionTypes.FETCH_LEVEL_BY_ID, response.data));
  } catch (error: any) {
    yield put(LevelResponseError(LevelActionTypes.FETCH_LEVEL_BY_ID, error));
  }
}

// Worker saga: post Level
function* postLevelSaga({ payload }: LevelData): SagaIterator {
  try {
    const response = yield call(ApiPostLevel, payload);
    yield put(LevelResponseSuccess(LevelActionTypes.POST_LEVEL, response.data, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(LevelResponseError(LevelActionTypes.POST_LEVEL, error));
  }
}

// Worker saga: update Level
function* updateLevelSaga({ payload }: LevelData): SagaIterator {
  try {
    const response = yield call(ApiUpdateLevel, payload);

    yield put(LevelResponseSuccess(LevelActionTypes.PUT_LEVEL, response.data, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(LevelResponseError(LevelActionTypes.PUT_LEVEL, error));
  }
}

// Worker saga: delete Level
function* deleteLevelSaga({ payload }: LevelData): SagaIterator {
  try {
    const response = yield call(ApiDeleteLevel, payload);

    yield put(LevelResponseSuccess(LevelActionTypes.DELETE_LEVEL, response.data, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(LevelResponseError(LevelActionTypes.DELETE_LEVEL, error));
  }
}

export function* watchFetchLevels() {
  yield takeEvery(LevelActionTypes.FETCH_LEVELS, fetchLevelsSaga);
}

export function* watchFetchLevelById() {
  yield takeEvery(LevelActionTypes.FETCH_LEVEL_BY_ID, fetchLevelByIdSaga);
}

export function* watchPostLevel() {
  yield takeEvery(LevelActionTypes.POST_LEVEL, postLevelSaga);
}

export function* watchUpdateLevel() {
  yield takeEvery(LevelActionTypes.PUT_LEVEL, updateLevelSaga);
}

export function* watchDeleteLevel() {
  yield takeEvery(LevelActionTypes.DELETE_LEVEL, deleteLevelSaga);
}

// Root saga

// Root saga
function* levelSaga() {
  yield all([fork(watchFetchLevels), fork(watchFetchLevelById), fork(watchPostLevel), fork(watchUpdateLevel), fork(watchDeleteLevel)]);
}

export default levelSaga;
