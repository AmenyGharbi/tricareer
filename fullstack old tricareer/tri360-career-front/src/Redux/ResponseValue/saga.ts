import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { ReponseValueResponseSuccess } from './actions';
import { ReponseValueActionTypes } from './constants';
import { FetchResponseValueByIdApplication, PostResponseValue } from '../../helpers';

function* SPostReponseValue({ payload }: any): SagaIterator {
  try {
    const response = yield call(PostResponseValue, payload.data);
    const Rep = response.data;
    yield put(ReponseValueResponseSuccess(ReponseValueActionTypes.POST_REPONSEVALUE, Rep));
  } catch (error: any) {
    yield put(ReponseValueResponseSuccess(ReponseValueActionTypes.POST_REPONSEVALUE, error));
  }
}
function* SfetchlResponeValueByIdAppsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(FetchResponseValueByIdApplication, payload.idApp);
    const App = response.data;

    yield put(ReponseValueResponseSuccess(ReponseValueActionTypes.FETCH_REPONSEVALUE, App));
  } catch (error: any) {
    yield put(ReponseValueResponseSuccess(ReponseValueActionTypes.FETCH_REPONSEVALUE, error));
  }
}

export function* watchPostReponseValue() {
  yield takeEvery(ReponseValueActionTypes.POST_REPONSEVALUE, SPostReponseValue);
}
export function* watchFetchReponseValueByApp() {
  yield takeEvery(ReponseValueActionTypes.FETCH_REPONSEVALUE, SfetchlResponeValueByIdAppsaga);
}
function* ReponseValueSaga() {
  yield all([fork(watchPostReponseValue), fork(watchFetchReponseValueByApp)]);
}

export default ReponseValueSaga;
