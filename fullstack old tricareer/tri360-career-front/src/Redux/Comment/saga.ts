import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { CommentResponseError, CommentResponseSuccess } from './actions';
import { CommentActionTypes } from './constants';

import { SagaIterator } from '@redux-saga/core';
import { SuccessMsg } from '../../helpers/model/enum/crud.enum';
import { ApiDeletecomment, ApiFetchcommentById, ApiFetchcomments, ApiGetCommentByRecruitmentProcessId, ApiPostcomment, ApiUpdatecomment } from '../../helpers';

type CommentData = {
  payload: any;
  type: string;
};

// Worker saga: fetch Comments
function* fetchCommentsSaga(): SagaIterator {
  try {
    const response = yield call(ApiFetchcomments);
    yield put(CommentResponseSuccess(CommentActionTypes.FETCH_COMMENTS, response.data));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.FETCH_COMMENTS, error));
  }
}

// Worker saga: fetch Comment by ID
function* fetchCommentByIdSaga({ payload }: CommentData): SagaIterator {
  try {
    const response = yield call(ApiFetchcommentById, payload);
    yield put(CommentResponseSuccess(CommentActionTypes.FETCH_COMMENT_BY_ID, response.data));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.FETCH_COMMENT_BY_ID, error));
  }
}

function* fetchCommentByRecruitmentProcessId({ payload }: CommentData): SagaIterator {
  try {
    const response = yield call(ApiGetCommentByRecruitmentProcessId, payload);
    yield put(CommentResponseSuccess(CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId, response.data));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId, error));
  }
}

// Worker saga: post Comment
function* postCommentSaga({ payload }: CommentData): SagaIterator {
  try {
    const response = yield call(ApiPostcomment, payload);
    yield put(CommentResponseSuccess(CommentActionTypes.POST_COMMENT, response.data, SuccessMsg.POST_MSG));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.POST_COMMENT, error));
  }
}

// Worker saga: update Comment
function* updateCommentSaga({ payload }: CommentData): SagaIterator {
  try {
    const response = yield call(ApiUpdatecomment, payload);

    yield put(CommentResponseSuccess(CommentActionTypes.PUT_COMMENT, response.data, SuccessMsg.PUT_MSG));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.PUT_COMMENT, error));
  }
}

// Worker saga: delete Comment
function* deleteCommentSaga({ payload }: CommentData): SagaIterator {
  try {
    const response = yield call(ApiDeletecomment, payload);

    yield put(CommentResponseSuccess(CommentActionTypes.DELETE_COMMENT, response.data, SuccessMsg.DELETE_MSG));
  } catch (error: any) {
    yield put(CommentResponseError(CommentActionTypes.DELETE_COMMENT, error));
  }
}

export function* watchFetchComments() {
  yield takeEvery(CommentActionTypes.FETCH_COMMENTS, fetchCommentsSaga);
}

export function* watchFetchCommentById() {
  yield takeEvery(CommentActionTypes.FETCH_COMMENT_BY_ID, fetchCommentByIdSaga);
}

export function* watchPostComment() {
  yield takeEvery(CommentActionTypes.POST_COMMENT, postCommentSaga);
}

export function* watchUpdateComment() {
  yield takeEvery(CommentActionTypes.PUT_COMMENT, updateCommentSaga);
}

export function* watchDeleteComment() {
  yield takeEvery(CommentActionTypes.DELETE_COMMENT, deleteCommentSaga);
}

export function* watchFectCommentByRecruitmentProcessId() {
  yield takeEvery(CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId, fetchCommentByRecruitmentProcessId);
}
// Root saga

// Root saga
function* CommentSaga() {
  yield all([fork(watchFetchComments), fork(watchFetchCommentById), fork(watchPostComment), fork(watchUpdateComment), fork(watchDeleteComment), fork(watchFectCommentByRecruitmentProcessId)]);
}

export default CommentSaga;
