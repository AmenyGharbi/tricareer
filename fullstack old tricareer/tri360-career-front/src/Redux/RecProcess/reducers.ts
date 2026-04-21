// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { RecProcessActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  RecProcesss: [],
  AllRecProcesss: [],
  lastRecProcesss: null,
  loading: false,
};

type RecProcessActionType = {
  type:
    | RecProcessActionTypes.RECPROCESS_RESPONSE_SUCCESS
    | RecProcessActionTypes.RECPROCESS_RESPONSE_ERROR
    | RecProcessActionTypes.FETCH_RECPROCESS
    | RecProcessActionTypes.FETCH_ALL_RECPROCESS
    | RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP
    | RecProcessActionTypes.FETCH_RECPROCESS_BY_ID
    | RecProcessActionTypes.PUT_RECPROCESS
    | RecProcessActionTypes.PUT_RECPROCESS_DATE
    | RecProcessActionTypes.POST_RECPROCESS;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
  };
};

type State = {
  RecProcesss: any[];
  lastRecProcesss: any;
  loading: boolean;
  AllRecProcesss: any[];
};

const RecProcessCReduce = (state: State = INIT_STATE, action: RecProcessActionType): any => {
  switch (action.type) {
    case RecProcessActionTypes.RECPROCESS_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case RecProcessActionTypes.FETCH_RECPROCESS: {
          return {
            ...state,
            RecProcesss: action.payload.data,
            loading: false,
          };
        }
        case RecProcessActionTypes.PUT_RECPROCESS_DATE: {
          return {
            ...state,
            loading: false,
          };
        }
        case RecProcessActionTypes.FETCH_ALL_RECPROCESS: {
          return {
            ...state,
            AllRecProcesss: action.payload.data,
            loading: false,
          };
        }
        case RecProcessActionTypes.FETCH_RECPROCESS_BY_ID: {
          return {
            ...state,
            RecProcesss: action.payload.data,
            loading: false,
          };
        }
        case RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP: {
          return {
            ...state,
            LastRecProcesss: action.payload.data,
            loading: false,
          };
        }
        case RecProcessActionTypes.POST_RECPROCESS: {
          return {
            ...state,
            loading: false,
          };
        }
        case RecProcessActionTypes.PUT_RECPROCESS: {
          return {
            ...state,
            loading: false,
          };
        }
        default:
          return { ...state };
      }

    case RecProcessActionTypes.RECPROCESS_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case RecProcessActionTypes.FETCH_RECPROCESS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RecProcessActionTypes.PUT_RECPROCESS_DATE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RecProcessActionTypes.FETCH_ALL_RECPROCESS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RecProcessActionTypes.POST_RECPROCESS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RecProcessActionTypes.PUT_RECPROCESS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case RecProcessActionTypes.FETCH_RECPROCESS:
      return { ...state, loading: true };
    case RecProcessActionTypes.PUT_RECPROCESS_DATE:
      return { ...state, loading: true };
    case RecProcessActionTypes.FETCH_ALL_RECPROCESS:
      return { ...state, loading: true };
    case RecProcessActionTypes.FETCH_RECPROCESS_BY_ID:
      return { ...state, loading: true };
    case RecProcessActionTypes.FETCH_RECPROCESS_BY_ID_APP:
      return { ...state, loading: true };
    case RecProcessActionTypes.POST_RECPROCESS:
      return { ...state, loading: true };
    case RecProcessActionTypes.PUT_RECPROCESS:
      return { ...state, loading: true };
    default:
      return { ...state };
  }
};

export default RecProcessCReduce;
