import { StatusActionTypes } from './constants';

const INIT_STATE = {
  statuses: [],
  statusById: null,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
};

type StatusActionType = {
  type:
    | StatusActionTypes.STATUS_RESPONSE_SUCCESS
    | StatusActionTypes.STATUS_RESPONSE_ERROR
    | StatusActionTypes.FETCH_STATUSES
    | StatusActionTypes.FETCH_STATUS_BY_ID
    | StatusActionTypes.POST_STATUS
    | StatusActionTypes.PUT_STATUS
    | StatusActionTypes.DELETE_STATUS;
  payload: {
    actionType: string;
    data: any;
    error: string;
    msg: string;
  };
};

type State = {
  statuses: any[];
  statusById: any;
  loading: boolean;
  error: string;
  msg: String;
  retourData: boolean;
};

const StatusReducer = (state: State = INIT_STATE, action: StatusActionType): State => {
  switch (action.type) {
    case StatusActionTypes.STATUS_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case StatusActionTypes.FETCH_STATUSES: {
          return {
            ...state,
            statuses: action.payload.data,
            loading: false,
            msg: '',
          };
        }

        case StatusActionTypes.FETCH_STATUS_BY_ID: {
          return {
            ...state,
            statusById: action.payload.data,
            loading: false,
            msg: '',
          };
        }

        case StatusActionTypes.DELETE_STATUS: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case StatusActionTypes.POST_STATUS: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case StatusActionTypes.PUT_STATUS: {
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

    case StatusActionTypes.STATUS_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case StatusActionTypes.FETCH_STATUSES: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case StatusActionTypes.FETCH_STATUS_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case StatusActionTypes.POST_STATUS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case StatusActionTypes.PUT_STATUS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case StatusActionTypes.FETCH_STATUSES:
      return { ...state, loading: true };

    case StatusActionTypes.FETCH_STATUS_BY_ID:
      return { ...state, loading: true };

    case StatusActionTypes.POST_STATUS:
      return { ...state, loading: true };

    case StatusActionTypes.PUT_STATUS:
      return { ...state, loading: true };

    case StatusActionTypes.DELETE_STATUS:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default StatusReducer;
