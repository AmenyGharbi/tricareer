import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { AiResponseError, AiResponseSuccess, FetchAIAction } from './actions';
import { AiActionTypes } from './constants';
import { ApiFetchAiResult, postCv } from '../../helpers';
import { fetchApplication } from '../actions';

function* SPostsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(postCv, payload.data);
    yield put(AiResponseSuccess(AiActionTypes.POST_AI, response.data));
    yield call(SFetchAisaga);
    yield put(FetchAIAction());
  } catch (error: any) {
    yield put(AiResponseError(AiActionTypes.POST_AI, error));
  }
}
function* SFetchAisaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchAiResult);

    yield put(AiResponseSuccess(AiActionTypes.FETCH_AI, response.data));
  } catch (error: any) {
    yield put(AiResponseError(AiActionTypes.FETCH_AI, error));
  }
}
export function* watchPostAi() {
  yield takeEvery(AiActionTypes.POST_AI, SPostsaga);
}
export function* watchFetchAi() {
  yield takeEvery(AiActionTypes.FETCH_AI, SFetchAisaga);
}
function* AiSaga() {
  yield all([fork(watchPostAi), fork(watchFetchAi)]);
}

export default AiSaga;
