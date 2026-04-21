import { all, fork, put, takeEvery, call, takeLatest } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import {
  ApiDeleteExaman,
  ApiFetchExaman,
  ApiFetchExamanById,
  ApiPostExaman,
  ApiPutExaman,
  DeleteQuestionDetailExaman,
  DeleteSectionDetailExaman,
  PostDataExamanwithQuestions,
  PostDetailExaman,
} from '../../helpers';
import { ExamanResponseError, ExamanResponseSuccess } from './actions';
import { ExamanActionTypes } from './constants';
import { SfetchSectionByidExamansaga } from '../SectionC/saga';
import { AfetchSectionByidExaman } from '../actions';

// apicore

function* SfetchExamansaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchExaman);
    const Examan = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.FETCH_EXAMAN, Examan));
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.FETCH_EXAMAN, error));
  }
}

function* SfetchExamanByidsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ApiFetchExamanById, payload.IdExaman);
    const Examan = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.FETCH_EXAMANBYID, Examan));
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.FETCH_EXAMANBYID, error));
  }
}

function* SPostExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ApiPostExaman, payload.Data);
    const rep = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.POST_EXAMAN, rep));
    yield call(SfetchExamansaga);
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.POST_EXAMAN, error));
  }
}
function* SPutExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ApiPutExaman, payload.Data);
    const rep = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.PUT_EXAMAN, rep));
    yield call(SfetchExamansaga);
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.PUT_EXAMAN, error));
  }
}
function* SDeleteExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ApiDeleteExaman, payload.IdExaman);
    const rep = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.DELETE_EXAMAN, rep));
    yield call(SfetchExamansaga);
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.DELETE_EXAMAN, error));
  }
}

function* SPostExmanaWithQuestionssaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PostDataExamanwithQuestions, payload.Examan);
    yield call(SfetchExamansaga);
  } catch (error: any) {}
}
function* SPostDetailExmansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PostDetailExaman, payload.Examan.dataEx);
    const ExamanId = payload.Examan.ExamanId;
    if (response.status === 200) {
      yield put(AfetchSectionByidExaman(ExamanId));
    }
  } catch (error: any) {}
}

function* SDeleteSectionDetailExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(DeleteSectionDetailExaman, payload.data.DeleteData);
    const rep = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN, rep));
    const ExamanId = payload.data.idExaman;
    if (response.status === 200) {
      yield put(AfetchSectionByidExaman(ExamanId));
    }
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN, error));
  }
}
function* SDeleteQuestionDetailExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(DeleteQuestionDetailExaman, payload.data.DeleteData);
    const rep = response.data;
    yield put(ExamanResponseSuccess(ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN, rep));
    const ExamanId = payload.data.idExaman;
    if (response.status === 200) {
      yield put(AfetchSectionByidExaman(ExamanId));
    }
  } catch (error: any) {
    yield put(ExamanResponseError(ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN, error));
  }
}
export function* watchFetchExaman() {
  yield takeEvery(ExamanActionTypes.FETCH_EXAMAN, SfetchExamansaga);
}
export function* watchFetchExamanbYId() {
  yield takeEvery(ExamanActionTypes.FETCH_EXAMANBYID, SfetchExamanByidsaga);
}

export function* watchPostExaman() {
  yield takeEvery(ExamanActionTypes.POST_EXAMAN, SPostExamansaga);
}
export function* watchPutExaman() {
  yield takeEvery(ExamanActionTypes.PUT_EXAMAN, SPutExamansaga);
}
export function* watchDeleteExaman() {
  yield takeEvery(ExamanActionTypes.DELETE_EXAMAN, SDeleteExamansaga);
}
function* watchpostExamanWithQuestionssaga() {
  yield takeLatest(ExamanActionTypes.POST_EXAMANWITHQUESTIONS, SPostExmanaWithQuestionssaga);
}

function* watchpostDetailExamansaga() {
  yield takeLatest(ExamanActionTypes.POST_DETAIL_EXAMAN, SPostDetailExmansaga);
}
export function* watchDeleteSectionDetailExaman() {
  yield takeLatest(ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN, SDeleteSectionDetailExamansaga);
}
export function* watchDeleteQuestionDetailExaman() {
  yield takeLatest(ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN, SDeleteQuestionDetailExamansaga);
}
function* ExamanCSaga() {
  yield all([
    fork(watchFetchExaman),
    fork(watchDeleteQuestionDetailExaman),
    fork(watchDeleteExaman),
    fork(watchDeleteSectionDetailExaman),
    fork(watchpostDetailExamansaga),
    fork(watchFetchExamanbYId),
    fork(watchPostExaman),
    fork(watchPutExaman),
    fork(watchpostExamanWithQuestionssaga),
  ]);
}

export default ExamanCSaga;
