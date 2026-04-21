import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';

// apicore
import { APICore } from '../../helpers/api/apiCore';

import Swal from 'sweetalert2';
import { QuestionActionTypes } from './constants';
import { ActionDeleteQuestion, fetchQuestion, fetchQuestionByid, fetchQuestionBysectionid, postQuestion, PostQuestionWithAnswers, putQuestion, PutQuestionWithAnswers } from '../../helpers/api';
import { fetchQuestionByIdSection, NewQuestionId, QuestionResponseError, QuestionResponseSuccess } from './actions';

function* SfetchQuestionsaga(): SagaIterator {
  try {
    const response = yield call(fetchQuestion);
    const Question = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.FETCH_QUESTION, Question));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.FETCH_QUESTION, error));
  }
}

function* SfetchQuestionByidsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(fetchQuestionByid, payload.IdQuestion);
    const Question = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.FETCH_QUESTIONBYID, Question));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.FETCH_QUESTIONBYID, error));
  }
}

function* SfetchQuestionByidSectionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(fetchQuestionBysectionid, payload.idSection);
    const Question = response.data;

    yield put(QuestionResponseSuccess(QuestionActionTypes.FETCH_QUESTION_BYIDSECTION, Question));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.FETCH_QUESTION_BYIDSECTION, error));
  }
}

function* SPostQuestionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(postQuestion, payload.Data);
    const rep = response.data;

    yield put(QuestionResponseSuccess(QuestionActionTypes.POST_QUESTION, rep));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.POST_QUESTION, error));
  }
}
function* SPostQuestionWithAnswerssaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PostQuestionWithAnswers, payload.Data);
    const rep = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.POST_QUESTION_WITH_ANSWERS, rep));
    yield put(fetchQuestionByIdSection(rep.idSection));
    yield put(NewQuestionId(rep.idQuestion));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.POST_QUESTION_WITH_ANSWERS, error));
  }
}
function* SPutQuestionWithAnswerssaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(PutQuestionWithAnswers, payload.Data);
    const rep = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS, rep));
    yield put(fetchQuestionByIdSection(payload.idSection));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS, error));
  }
}
function* SPutQuestionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(putQuestion, payload.Data);
    const rep = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.PUT_QUESTION, rep));
    yield call(SfetchQuestionsaga);
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.PUT_QUESTION, error));
  }
}
function* SDeleteQuestionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ActionDeleteQuestion, payload.IdQuestion.idQuestion);
    const rep = response.data;
    yield put(QuestionResponseSuccess(QuestionActionTypes.DELETE_QUESTION, rep));
    const idSection = payload.IdQuestion.idSection;
    yield put(fetchQuestionByIdSection(idSection));
  } catch (error: any) {
    yield put(QuestionResponseError(QuestionActionTypes.DELETE_QUESTION, error));
  }
}
export function* watchFetchQuestion() {
  yield takeEvery(QuestionActionTypes.FETCH_QUESTION, SfetchQuestionsaga);
}
export function* watchFetchQuestionbYId() {
  yield takeEvery(QuestionActionTypes.FETCH_QUESTIONBYID, SfetchQuestionByidsaga);
}
export function* watchFetchQuestionbYIdSection() {
  yield takeEvery(QuestionActionTypes.FETCH_QUESTION_BYIDSECTION, SfetchQuestionByidSectionsaga);
}

export function* watchPostQuestion() {
  yield takeEvery(QuestionActionTypes.POST_QUESTION, SPostQuestionsaga);
}
export function* watchPutQuestion() {
  yield takeEvery(QuestionActionTypes.PUT_QUESTION, SPutQuestionsaga);
}
export function* watchDeleteQuestion() {
  yield takeEvery(QuestionActionTypes.DELETE_QUESTION, SDeleteQuestionsaga);
}
export function* watchPostQuestionWithAnswers() {
  yield takeEvery(QuestionActionTypes.POST_QUESTION_WITH_ANSWERS, SPostQuestionWithAnswerssaga);
}
export function* watchPutQuestionWithAnswers() {
  yield takeEvery(QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS, SPutQuestionWithAnswerssaga);
}
function* QuestionCSaga() {
  yield all([
    fork(watchFetchQuestion),
    fork(watchDeleteQuestion),
    fork(watchFetchQuestionbYId),
    fork(watchPostQuestion),
    fork(watchPutQuestion),
    fork(watchFetchQuestionbYIdSection),
    fork(watchPostQuestionWithAnswers),
    fork(watchPutQuestionWithAnswers),
  ]);
}

export default QuestionCSaga;
