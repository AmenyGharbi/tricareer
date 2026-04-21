import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { ApiPostAnswer, DeleteAnswersByid, fetchAnswersByidQuestion } from '../../helpers';
import { AnswerResponseError, AnswerResponseSuccess } from './actions';
import { AnswerActionTypes } from './constants';
import { fetchQuestionByIdSection } from '../actions';

// apicore
function* SPostAnswer({ payload }: any): SagaIterator {
  try {
    const response = yield call(ApiPostAnswer, payload.Answer);
    if (response.status === 200) {
      // yield call(SfetchApplicationsaga)
    }
    const App = response.data;
    yield put(AnswerResponseSuccess(AnswerActionTypes.POST_ANSWER, App));
    yield put(fetchQuestionByIdSection(payload.idSection));
  } catch (error: any) {
    yield put(AnswerResponseSuccess(AnswerActionTypes.POST_ANSWER, error));
  }
}

function* SfetchAnswerByidQuestionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(fetchAnswersByidQuestion, payload.IdQuestion);
    const Answers = response.data;
    yield put(AnswerResponseSuccess(AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID, Answers));
  } catch (error: any) {
    yield put(AnswerResponseError(AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID, error));
  }
}
function* SDeleteAnswerBYIdsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(DeleteAnswersByid, payload.IdAnswer);
    const Answers = response.data;
    yield put(AnswerResponseSuccess(AnswerActionTypes.DELETE_ANSWER, Answers));
  } catch (error: any) {
    yield put(AnswerResponseError(AnswerActionTypes.DELETE_ANSWER, error));
  }
}

export function* watchFetchQuestionbYId() {
  yield takeEvery(AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID, SfetchAnswerByidQuestionsaga);
}
export function* watchDeleteAnswerbYId() {
  yield takeEvery(AnswerActionTypes.DELETE_ANSWER, SDeleteAnswerBYIdsaga);
}
export function* watchPostAnswer() {
  yield takeEvery(AnswerActionTypes.POST_ANSWER, SPostAnswer);
}
function* AnswerSaga() {
  yield all([fork(watchFetchQuestionbYId), fork(watchDeleteAnswerbYId), fork(watchPostAnswer)]);
}

export default AnswerSaga;
