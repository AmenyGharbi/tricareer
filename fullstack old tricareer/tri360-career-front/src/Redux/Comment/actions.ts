// Import constants

import { Comment } from '../../helpers';
import { CommentActionTypes } from './constants';

export type CommentActionType = {
  type:
    | CommentActionTypes.COMMENT_RESPONSE_SUCCESS
    | CommentActionTypes.COMMENT_RESPONSE_ERROR
    | CommentActionTypes.FETCH_COMMENTS
    | CommentActionTypes.FETCH_COMMENT_BY_ID
    | CommentActionTypes.POST_COMMENT
    | CommentActionTypes.DELETE_COMMENT
    | CommentActionTypes.PUT_COMMENT
    | CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId;
  payload: {} | string;
};

// Success and error actions
export const CommentResponseSuccess = (actionType: string, data: any, msg?: string): CommentActionType => ({
  type: CommentActionTypes.COMMENT_RESPONSE_SUCCESS,
  payload: { actionType, data, msg },
});

export const CommentResponseError = (actionType: string, error: string): CommentActionType => ({
  type: CommentActionTypes.COMMENT_RESPONSE_ERROR,
  payload: { actionType, error },
});

// Basic CRUD actions
export const fetchComments = (): CommentActionType => ({
  type: CommentActionTypes.FETCH_COMMENTS,
  payload: {},
});
export const fetchCommentById = (CommentId: number): CommentActionType => ({
  type: CommentActionTypes.FETCH_COMMENT_BY_ID,
  payload: CommentId,
});
export const postComment = (Comment: Comment): CommentActionType => ({
  type: CommentActionTypes.POST_COMMENT,
  payload: Comment,
});
export const putComment = (Comment: Comment): CommentActionType => ({
  type: CommentActionTypes.PUT_COMMENT,
  payload: Comment,
});
export const deleteComment = (CommentId: number): CommentActionType => ({
  type: CommentActionTypes.DELETE_COMMENT,
  payload: CommentId,
});

export const fetchCommentByRecruitmentProcessId = (CommentId: number): CommentActionType => ({
  type: CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId,
  payload: CommentId,
});
