import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { ApiDisplayCv, ApiDownloadCv, ApifetchApplication, ApifetchApplicationById, ApifetchJobPosting, ApiPostApplication, ApiUpdateApplication } from '../../helpers';
import { ApplicationResponseError, ApplicationResponseSuccess, fetchApplicationByid } from './actions';
import { ApplicationActionTypes } from './constants';
import { FetchAIAction } from '../actions';

// apicore

export function* SfetchApplicationsaga(): SagaIterator {
  try {
    const response = yield call(ApifetchApplication);
    const App = response.data;
    yield put(ApplicationResponseSuccess(ApplicationActionTypes.FETCH_APPLICATION, App));
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.FETCH_APPLICATION, error));
  }
}
function* SfetchApplicationByIdsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApifetchApplicationById, payload.id);
    const App = response.data;
    console.log('SfetchApplicationByIdsaga');
    console.log(App);
    yield put(ApplicationResponseSuccess(ApplicationActionTypes.FETCH_APPLICATION_BY_ID, App));
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.FETCH_APPLICATION_BY_ID, error));
  }
}
function* SDisplayCVsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApiDisplayCv, payload);
    if (response.status === 200) {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const blob = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      // const link = document.createElement('a');
      // link.href = url;
      // link.setAttribute('download', payload);
      // document.body.appendChild(link);
      // link.click();
      // link.remove();

      yield put(ApplicationResponseSuccess(ApplicationActionTypes.DISPALY_CV, blob));
    }
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.FETCH_APPLICATION_BY_ID, error));
  }
}
function* SPostApplication({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApiPostApplication, payload);
    if (response.status === 200) {
      yield call(SfetchApplicationsaga);
      yield put(FetchAIAction());
    }
    const App = response.data;
    yield put(ApplicationResponseSuccess(ApplicationActionTypes.POST_APPLICATION, App));
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.POST_APPLICATION, error));
  }
}

function* SDownloadCvApplication({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApiDownloadCv, payload);
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.POST_APPLICATION, error));
  }
}
function* SPutApplication({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApiUpdateApplication, payload);
    if (response.status === 200) {
      yield call(SfetchApplicationsaga);
      yield put(fetchApplicationByid(parseInt(payload.applicationId)));
    }
    const App = response.data;
    yield put(ApplicationResponseSuccess(ApplicationActionTypes.PUT_APPLICATION, App));
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.PUT_APPLICATION, error));
  }
}

function* SfetchJobPostingsaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApifetchJobPosting);
    const App = response.data;
    yield put(ApplicationResponseSuccess(ApplicationActionTypes.FETCH_JOBPOSTING, App));
  } catch (error: any) {
    yield put(ApplicationResponseError(ApplicationActionTypes.FETCH_JOBPOSTING, error));
  }
}

export function* watchFetchByIdApp() {
  yield takeEvery(ApplicationActionTypes.FETCH_APPLICATION_BY_ID, SfetchApplicationByIdsaga);
}
export function* watchDisplayApp() {
  yield takeEvery(ApplicationActionTypes.DISPALY_CV, SDisplayCVsaga);
}
export function* watchFetchApp() {
  yield takeEvery(ApplicationActionTypes.FETCH_APPLICATION, SfetchApplicationsaga);
}

export function* watchPostApp() {
  yield takeEvery(ApplicationActionTypes.POST_APPLICATION, SPostApplication);
}

export function* watchDownloadCV() {
  yield takeEvery(ApplicationActionTypes.DOWNLOAD_CV, SDownloadCvApplication);
}
export function* watchPutApp() {
  yield takeEvery(ApplicationActionTypes.PUT_APPLICATION, SPutApplication);
}

export function* watchFetchJobPosting() {
  yield takeEvery(ApplicationActionTypes.FETCH_JOBPOSTING, SfetchJobPostingsaga);
}

function* ApplicationCSaga() {
  yield all([fork(watchFetchApp), fork(watchDisplayApp), fork(watchPostApp), fork(watchDownloadCV), fork(watchPutApp), fork(watchFetchJobPosting), fork(watchFetchByIdApp)]);
}

export default ApplicationCSaga;
