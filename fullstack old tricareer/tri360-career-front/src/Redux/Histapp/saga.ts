import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { HistAppActionTypes } from './constants';
import { getAllHistOfApplication, PostHistApp } from '../../helpers';
import { HistAppResponseError, HistAppResponseSuccess } from './actions';

// apicore

// function* SfetchHistAppsaga(): SagaIterator {
//     try {
//         const response = yield call(fetchis);
//         const App = response.data
//         yield put(HistAppResponseSuccess(HistAppActionTypes.FETCH_HISTAPP, App));
//     } catch (error: any) {
//         yield put(HistAppResponseError(HistAppActionTypes.FETCH_HISTAPP, error));
//     }
// }

function* SfetchHistAppByIdsaga({ payload }: any): SagaIterator {
  try {
    console.log(payload);
    const response = yield call(getAllHistOfApplication, payload.idapp);
    const App = response.data;
    yield put(HistAppResponseSuccess(HistAppActionTypes.FETCH_HISTAPP_BY_ID, App));
  } catch (error: any) {
    yield put(HistAppResponseError(HistAppActionTypes.FETCH_HISTAPP_BY_ID, error));
  }
}

function* SPostHistApp({ payload }: any): SagaIterator {
  try {
    const response = yield call(PostHistApp, payload);
    const App = response.data;
    yield put(HistAppResponseSuccess(HistAppActionTypes.POST_HISTAPP, App));
  } catch (error: any) {
    yield put(HistAppResponseError(HistAppActionTypes.POST_HISTAPP, error));
  }
}

// function* SPutHistApp({ payload }: any): SagaIterator {
//     try {
//         const response = yield call(ApiUpdateHistApp, payload);
//         if (response.status === 200) {
//             yield call(SfetchHistAppsaga)
//         }
//         const App = response.data
//         yield put(HistAppResponseSuccess(HistAppActionTypes.PUT_HistApp, App));
//     } catch (error: any) {
//         yield put(HistAppResponseError(HistAppActionTypes.PUT_HistApp, error));
//     }
// }

export function* watchFetchHistAppByApp() {
  yield takeEvery(HistAppActionTypes.FETCH_HISTAPP_BY_ID, SfetchHistAppByIdsaga);
}

export function* watchPostHistApp() {
  yield takeEvery(HistAppActionTypes.POST_HISTAPP, SPostHistApp);
}
// export function* watchPutApp() {
//     yield takeEvery(HistAppActionTypes.PUT_HistApp, SPutHistApp);
// }

// export function* watchFetchJobPosting() {
//     yield takeEvery(HistAppActionTypes.FETCH_JOBPOSTING, SfetchJobPostingsaga);
// }

function* HistAppCSaga() {
  yield all([fork(watchPostHistApp), fork(watchFetchHistAppByApp)]);
}

export default HistAppCSaga;
