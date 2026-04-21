import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { RecProcessResponseError, RecProcessResponseSuccess } from './actions';
import { RecProcessActionTypes } from './constants';
import { GetlastRecrutementProcessByIdApp, GetRecrutementById, GetRecrutementProcess, PostRecrutementProcess, PutRecrutementProcess } from '../../helpers';
import { SfetchApplicationsaga } from '../Application/saga';

// apicore

function* SfetchlASTRecProcessByIdAppsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(GetlastRecrutementProcessByIdApp, payload.IdApp);
    const App = response.data;
    yield put(RecProcessResponseSuccess(RecProcessActionTypes.FETCH_RECPROCESS, App));
  } catch (error: any) {
    yield put(RecProcessResponseError(RecProcessActionTypes.FETCH_RECPROCESS, error));
  }
}

function* SfetchRecProcesssaga(): SagaIterator {
  try {
    const response = yield call(GetRecrutementProcess);
    const App = response.data;

    yield put(RecProcessResponseSuccess(RecProcessActionTypes.FETCH_ALL_RECPROCESS, App));
  } catch (error: any) {
    yield put(RecProcessResponseError(RecProcessActionTypes.FETCH_ALL_RECPROCESS, error));
  }
}
function* SputRecProcesssaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(PutRecrutementProcess, payload.data);
    const App = response.data;
    yield put(RecProcessResponseSuccess(RecProcessActionTypes.PUT_RECPROCESS_DATE, App));
    yield call(SfetchRecProcesssaga);
  } catch (error: any) {
    yield put(RecProcessResponseError(RecProcessActionTypes.PUT_RECPROCESS_DATE, error));
  }
}
function* SPostRecProcess({ payload }: any): SagaIterator {
  try {
    const response = yield call(PostRecrutementProcess, payload);
    const App = response.data;
    if (response.status === 200) {
      yield call(SfetchApplicationsaga);
    }
    yield put(RecProcessResponseSuccess(RecProcessActionTypes.POST_RECPROCESS, App));
  } catch (error: any) {
    yield put(RecProcessResponseError(RecProcessActionTypes.POST_RECPROCESS, error));
  }
}

// function* SPutRecProcess({ payload }: any): SagaIterator {
//     try {
//         const response = yield call(ApiUpdateRecProcess, payload);
//         if (response.status === 200) {
//             yield call(SfetchRecProcesssaga)
//         }
//         const App = response.data
//         yield put(RecProcessResponseSuccess(RecProcessActionTypes.PUT_RecProcess, App));
//     } catch (error: any) {
//         yield put(RecProcessResponseError(RecProcessActionTypes.PUT_RecProcess, error));
//     }
// }

export function* watchLastFetchRecProcessByIdApp() {
  yield takeEvery(RecProcessActionTypes.FETCH_RECPROCESS, SfetchlASTRecProcessByIdAppsaga);
}
export function* watchFetchRecProcessByIdApp() {
  yield takeEvery(RecProcessActionTypes.FETCH_ALL_RECPROCESS, SfetchRecProcesssaga);
}

export function* watchPostRecProcess() {
  yield takeEvery(RecProcessActionTypes.POST_RECPROCESS, SPostRecProcess);
}
export function* watchPutRecProcess() {
  yield takeEvery(RecProcessActionTypes.PUT_RECPROCESS_DATE, SputRecProcesssaga);
}
// export function* watchPutApp() {
//     yield takeEvery(RecProcessActionTypes.PUT_RecProcess, SPutRecProcess);
// }

// export function* watchFetchJobPosting() {
//     yield takeEvery(RecProcessActionTypes.FETCH_JOBPOSTING, SfetchJobPostingsaga);
// }

function* RecProcessCSaga() {
  yield all([fork(watchPostRecProcess), fork(watchPutRecProcess), fork(watchLastFetchRecProcessByIdApp), fork(watchFetchRecProcessByIdApp)]);
}

export default RecProcessCSaga;
