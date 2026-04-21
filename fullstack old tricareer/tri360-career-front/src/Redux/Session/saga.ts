import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { GetResponseDetailWithScoreByIdSession, GetSessionAllByIdApp, getSessionById, getsessions, PostNewSessionForSameRecProcess, PostSession, PutSession } from '../../helpers';
import { SessionResponseError, SessionResponseSuccess } from './actions';
import { SessionActionMsg, SessionActionTypes } from './constants';

function* SfetchSessionssaga(): SagaIterator {
  try {
    const response = yield call(getsessions);
    const Session = response.data;
    yield put(SessionResponseSuccess(SessionActionTypes.FETCH_SESSIONS, Session));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.FETCH_SESSIONS, error));
  }
}

function* SfetchSessionByIDsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(getSessionById, payload.SessionId);
    const Session = response.data;
    yield put(SessionResponseSuccess(SessionActionTypes.FETCH_SESSION_BY_ID, Session));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.FETCH_SESSION_BY_ID, error));
  }
}
function* SPostsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PostSession, payload.Session);

    yield put(SessionResponseSuccess(SessionActionTypes.POST_SESSION, response.data));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.POST_SESSION, error));
  }
}
function* SPostNewSessionForSameRecProcessSaga({ payload }: any): SagaIterator {
  try {
    const response = yield call(PostNewSessionForSameRecProcess, payload);

    yield put(SessionResponseSuccess(SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS, response.data, SessionActionMsg.POST_NEW_SESSION_FOR_SAME_RECPROCESS_MSG));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS, error));
  }
}

function* SPutSession({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PutSession, payload.Session);
    yield put(SessionResponseSuccess(SessionActionTypes.PUT_SESSION, response.data));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.PUT_SESSION, error));
  }
}
function* SGetResponseDetailWithScoreByIdSession({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(GetResponseDetailWithScoreByIdSession, payload.ID_ENCRYPT);

    yield put(SessionResponseSuccess(SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION, response.data));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION, error));
  }
}
function* sGetSessionAllByIdApp({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(GetSessionAllByIdApp, payload.idApp);
    yield put(SessionResponseSuccess(SessionActionTypes.FETCH_SESSIONS_BY_IDAPP, response.data));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.FETCH_SESSIONS_BY_IDAPP, error));
  }
}

function* Reset(): SagaIterator {
  try {
    yield put(SessionResponseSuccess(SessionActionTypes.POST_SESSION, null));
  } catch (error: any) {
    yield put(SessionResponseError(SessionActionTypes.POST_SESSION, error));
  }
}
export function* watchFetchSessionbYId() {
  yield takeEvery(SessionActionTypes.FETCH_SESSION_BY_ID, SfetchSessionByIDsaga);
}
export function* watchreset() {
  yield takeEvery(SessionActionTypes.RESETLINK, Reset);
}
export function* watchPostSession() {
  yield takeEvery(SessionActionTypes.POST_SESSION, SPostsaga);
}
export function* watchFetchSessions() {
  yield takeEvery(SessionActionTypes.FETCH_SESSIONS, SfetchSessionssaga);
}
export function* watchPutSession() {
  yield takeEvery(SessionActionTypes.PUT_SESSION, SPutSession);
}

export function* watchGetResponseDetailWithScoreByIdSession() {
  yield takeEvery(SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION, SGetResponseDetailWithScoreByIdSession);
}

export function* watchGetSessionAllByIdApp() {
  yield takeEvery(SessionActionTypes.FETCH_SESSIONS_BY_IDAPP, sGetSessionAllByIdApp);
}
export function* watchPostNewSessionForSameRecProcess() {
  yield takeEvery(SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS, SPostNewSessionForSameRecProcessSaga);
}

function* SessionSaga() {
  yield all([
    fork(watchFetchSessionbYId),
    fork(watchPostSession),
    fork(watchreset),
    fork(watchFetchSessions),
    fork(watchPutSession),
    fork(watchGetResponseDetailWithScoreByIdSession),
    fork(watchGetSessionAllByIdApp),
    fork(watchPostNewSessionForSameRecProcess),
  ]);
}

export default SessionSaga;
