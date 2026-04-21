// Import API and constants
import { APICore } from '../../helpers/api/apiCore';
import { Level } from '../../helpers/model/Level';
import { LevelActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  levels: [],
  levelById: undefined,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
};

type LevelActionType = {
  type: LevelActionTypes;
  payload: {
    actionType?: LevelActionTypes;
    data?: any;
    error?: String;
    msg?: String;
  };
};

type State = {
  levels: Level[];
  levelById?: Level;
  loading: boolean;
  error: string;
  msg?: string;
  retourData: boolean;
};
const LevelReducer = (state: State = INIT_STATE, action: LevelActionType): any => {
  switch (action.type) {
    case LevelActionTypes.LEVEL_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case LevelActionTypes.FETCH_LEVELS: {
          return {
            ...state,
            levels: action.payload.data,
            loading: false,
            msg: '',
          };
        }
        case LevelActionTypes.FETCH_LEVEL_BY_ID:
          return {
            ...state,
            levelById: action.payload.data,
            loading: false,
            msg: '',
          };
        case LevelActionTypes.POST_LEVEL: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case LevelActionTypes.PUT_LEVEL: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case LevelActionTypes.DELETE_LEVEL: {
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
    case LevelActionTypes.LEVEL_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case LevelActionTypes.FETCH_LEVELS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case LevelActionTypes.FETCH_LEVEL_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case LevelActionTypes.POST_LEVEL: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case LevelActionTypes.PUT_LEVEL: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case LevelActionTypes.DELETE_LEVEL: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case LevelActionTypes.FETCH_LEVELS:
      return { ...state, loading: true };
    case LevelActionTypes.FETCH_LEVEL_BY_ID:
      return { ...state, loading: true };
    case LevelActionTypes.POST_LEVEL:
      return { ...state, loading: true };
    case LevelActionTypes.PUT_LEVEL:
      return { ...state, loading: true };
    case LevelActionTypes.DELETE_LEVEL:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default LevelReducer;
