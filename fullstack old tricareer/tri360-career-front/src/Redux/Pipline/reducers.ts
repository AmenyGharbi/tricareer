// constants
import Pipline from '../../helpers/model/Pipline';
import { PiplineActionTypes } from './constants';

const INIT_STATE = {
  piplines: [],
  piplineById: undefined,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
};

type PiplineActionType = {
  type:
    | PiplineActionTypes.PIPLINE_RESPONSE_SUCCESS
    | PiplineActionTypes.PIPLINE_RESPONSE_ERROR
    | PiplineActionTypes.FETCH_PIPLINE
    | PiplineActionTypes.FETCH_PIPLINE_BY_ID
    | PiplineActionTypes.PUT_PIPLINE
    | PiplineActionTypes.DELEETE_PIPLINE
    | PiplineActionTypes.POST_PIPLINE;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
    msg?: string;
  };
};

type State = {
  piplines: Pipline[];
  piplineById?: Pipline;
  loading: boolean;
  error: string;
  msg?: string;
  retourData: boolean;
};

const PiplineCReduce = (state: State = INIT_STATE, action: PiplineActionType): any => {
  switch (action.type) {
    case PiplineActionTypes.PIPLINE_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case PiplineActionTypes.FETCH_PIPLINE: {
          return {
            ...state,
            piplines: action.payload.data,
            loading: false,
            msg: '',
          };
        }
        case PiplineActionTypes.FETCH_PIPLINE_BY_ID: {
          return {
            ...state,
            piplineById: action.payload.data,
            loading: false,
            msg: '',
          };
        }
        case PiplineActionTypes.POST_PIPLINE: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case PiplineActionTypes.PUT_PIPLINE: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case PiplineActionTypes.DELEETE_PIPLINE: {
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

    case PiplineActionTypes.PIPLINE_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case PiplineActionTypes.FETCH_PIPLINE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case PiplineActionTypes.FETCH_PIPLINE_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case PiplineActionTypes.POST_PIPLINE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case PiplineActionTypes.PUT_PIPLINE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case PiplineActionTypes.DELEETE_PIPLINE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case PiplineActionTypes.FETCH_PIPLINE:
      return { ...state, loading: true };
    case PiplineActionTypes.FETCH_PIPLINE_BY_ID:
      return { ...state, loading: true };
    case PiplineActionTypes.POST_PIPLINE:
      return { ...state, loading: true };
    case PiplineActionTypes.DELEETE_PIPLINE:
      return { ...state, loading: true };
    case PiplineActionTypes.PUT_PIPLINE:
      return { ...state, loading: true };
    default:
      return { ...state };
  }
};

export default PiplineCReduce;
