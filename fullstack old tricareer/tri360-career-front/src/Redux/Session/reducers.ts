// apicore
import { APICore } from '../../helpers/api/apiCore';
import { SessionActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  SessionById: [],
  loading: false,
  Sessions: [],
  SessionLink: null,
  sections: null,
  SessionsByIdProcess: [],
  retourData: false,
  msg: '',
};

type SessionActionType = {
  type:
    | SessionActionTypes.SESSION_RESPONSE_SUCCESS
    | SessionActionTypes.SESSION_RESPONSE_ERROR
    | SessionActionTypes.FETCH_SESSION_BY_ID
    | SessionActionTypes.FETCH_SESSIONS
    | SessionActionTypes.RESETLINK
    | SessionActionTypes.PUT_SESSION
    | SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION
    | SessionActionTypes.FETCH_SESSIONS_BY_IDAPP
    | SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS
    | SessionActionTypes.POST_SESSION;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
    msg?: string;
  };
};

type State = {
  SessionById: any[];
  Sessions: any[];
  SessionsByIdProcess: any[];
  SessionLink: any;
  loading?: boolean;
  sections: any;
  retourData: boolean;
  msg: string;
};

const SessionReduce = (state: State = INIT_STATE, action: SessionActionType): any => {
  switch (action.type) {
    case SessionActionTypes.SESSION_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case SessionActionTypes.POST_SESSION: {
          return {
            ...state,
            SessionLink: action.payload.data,
            loading: false,
          };
        }
        case SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS: {
          return {
            ...state,
            retourData: action.payload.data,
            msg: action.payload.msg,
            loading: false,
          };
        }

        case SessionActionTypes.FETCH_SESSIONS: {
          return {
            ...state,
            Sessions: action.payload.data,
            loading: false,
            msg: '',
            retourData: false,
          };
        }
        case SessionActionTypes.FETCH_SESSIONS_BY_IDAPP: {
          return {
            ...state,
            SessionsByIdProcess: action.payload.data,
            loading: false,
            msg: '',
            retourData: false,
          };
        }
        case SessionActionTypes.FETCH_SESSION_BY_ID: {
          return {
            ...state,
            SessionById: action.payload.data,
            loading: false,
            msg: '',
            retourData: false,
          };
        }
        case SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION: {
          return {
            ...state,
            sections: action.payload.data,
            loading: false,
            msg: '',
            retourData: false,
          };
        }
        case SessionActionTypes.PUT_SESSION: {
          return {
            ...state,
            loading: false,
          };
        }
        default:
          return { ...state };
      }

    case SessionActionTypes.SESSION_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case SessionActionTypes.FETCH_SESSION_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case SessionActionTypes.FETCH_SESSIONS_BY_IDAPP: {
          return {
            ...state,
            SessionsByIdProcess: action.payload.data,
            loading: false,
          };
        }
        case SessionActionTypes.PUT_SESSION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case SessionActionTypes.POST_SESSION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        default:
          return { ...state };
      }
    case SessionActionTypes.FETCH_SESSION_BY_ID:
      return { ...state, loading: true };
    case SessionActionTypes.POST_SESSION:
      return { ...state, loading: true };
    case SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS:
      return { ...state, loading: true };
    case SessionActionTypes.PUT_SESSION:
      return { ...state, loading: true };
    case SessionActionTypes.FETCH_SESSIONS_BY_IDAPP:
      return { ...state, loading: true };
    case SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default SessionReduce;
