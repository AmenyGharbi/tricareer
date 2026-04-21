// constants
import { AnswerActionTypes } from './constants';

export type AnswerActionType = {
  type:
    | AnswerActionTypes.ANSWER_RESPONSE_SUCCESS
    | AnswerActionTypes.ANSWER_RESPONSE_ERROR
    | AnswerActionTypes.FETCH_ANSWER
    | AnswerActionTypes.DELETE_ANSWER
    | AnswerActionTypes.POST_ANSWER
    | AnswerActionTypes.NOTIF
    | AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID;
  payload: {} | string;
};

export const AnswerResponseSuccess = (actionType: string, data: any | {}): AnswerActionType => ({
  type: AnswerActionTypes.ANSWER_RESPONSE_SUCCESS,
  payload: { actionType, data },
});
// common error
export const AnswerResponseError = (actionType: string, error: string): AnswerActionType => ({
  type: AnswerActionTypes.ANSWER_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchAnswers = (): AnswerActionType => ({
  type: AnswerActionTypes.FETCH_ANSWER,
  payload: {},
});
export const fetchNotif = (data: any): AnswerActionType => ({
  type: AnswerActionTypes.NOTIF,
  payload: { data },
});
export const fetchAnswerByIdQuestion = (IdQuestion: any): AnswerActionType => ({
  type: AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID,
  payload: { IdQuestion },
});

export const DeleteAnswerById = (IdAnswer: any): AnswerActionType => ({
  type: AnswerActionTypes.DELETE_ANSWER,
  payload: { IdAnswer },
});
export const PostAnswerAction = (data: any): AnswerActionType => ({
  type: AnswerActionTypes.POST_ANSWER,
  payload: data,
});
