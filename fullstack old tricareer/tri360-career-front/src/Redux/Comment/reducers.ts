// Import API and constants
import { Comment } from '../../helpers';
import { APICore } from '../../helpers/api/apiCore';

import { CommentActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  Comments: [],
  CommentById: undefined,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
  CommentsByRecruitmentProcessId: [],
};

type CommentActionType = {
  type: CommentActionTypes;
  payload: {
    actionType?: CommentActionTypes;
    data?: any;
    error?: String;
    msg?: String;
  };
};

type State = {
  Comments: Comment[];
  CommentById?: Comment;
  loading: boolean;
  error: string;
  msg?: string;
  retourData: boolean;
  CommentsByRecruitmentProcessId: Comment[];
};
const CommentReducer = (state: State = INIT_STATE, action: CommentActionType): any => {
  switch (action.type) {
    case CommentActionTypes.COMMENT_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case CommentActionTypes.FETCH_COMMENTS: {
          return {
            ...state,
            Comments: action.payload.data,
            loading: false,
            msg: '',
          };
        }
        case CommentActionTypes.FETCH_COMMENT_BY_ID:
          return {
            ...state,
            CommentById: action.payload.data,
            loading: false,
            msg: '',
          };
        case CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId:
          return {
            ...state,
            CommentsByRecruitmentProcessId: action.payload.data,
            loading: false,
            msg: '',
          };
        case CommentActionTypes.POST_COMMENT: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case CommentActionTypes.PUT_COMMENT: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case CommentActionTypes.DELETE_COMMENT: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        default:
          return { ...state };
      }
    case CommentActionTypes.COMMENT_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case CommentActionTypes.FETCH_COMMENTS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case CommentActionTypes.FETCH_COMMENT_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case CommentActionTypes.POST_COMMENT: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case CommentActionTypes.PUT_COMMENT: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case CommentActionTypes.DELETE_COMMENT: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case CommentActionTypes.FETCH_COMMENTS:
      return { ...state, loading: true };
    case CommentActionTypes.FETCH_COMMENT_BY_ID:
      return { ...state, loading: true };
    case CommentActionTypes.FETCH_COMMENTS_BY_RecruitmentProcessId:
      return { ...state, loading: true };
    case CommentActionTypes.POST_COMMENT:
      return { ...state, loading: true };
    case CommentActionTypes.PUT_COMMENT:
      return { ...state, loading: true };
    case CommentActionTypes.DELETE_COMMENT:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default CommentReducer;
