// apicore
import { User } from '../../helpers';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { UserActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  users: [],
  userById: null,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
  usersByRole: [],
};

type UserActionType = {
  type:
    | UserActionTypes.USER_RESPONSE_SUCCESS
    | UserActionTypes.USER_RESPONSE_ERROR
    | UserActionTypes.FETCH_USERS
    | UserActionTypes.FETCH_USER_BY_ID
    | UserActionTypes.FETCH_USERS_BY_ROLE
    | UserActionTypes.ADD_USER
    | UserActionTypes.UPDATE_USER
    | UserActionTypes.DELETE_USER;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
    msg?: string;
  };
};

type State = {
  users: User[];
  userById: any;
  loading: boolean;
  error: string;
  msg?: string;
  retourData: boolean;
  usersByRole: User[];
};

const UserReducer = (state: State = INIT_STATE, action: UserActionType): any => {
  switch (action.type) {
    case UserActionTypes.USER_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case UserActionTypes.FETCH_USERS: {
          return {
            ...state,
            users: action.payload.data,
            loading: false,
            msg: '',
          };
        }

        case UserActionTypes.FETCH_USER_BY_ID: {
          return {
            ...state,
            userById: action.payload.data,
            loading: false,
            msg: '',
          };
        }
        case UserActionTypes.FETCH_USERS_BY_ROLE: {
          return {
            ...state,
            usersByRole: action.payload.data,
            loading: false,
            msg: '',
          };
        }

        case UserActionTypes.ADD_USER: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case UserActionTypes.DELETE_USER: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case UserActionTypes.UPDATE_USER: {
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

    case UserActionTypes.USER_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case UserActionTypes.FETCH_USERS: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case UserActionTypes.FETCH_USER_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case UserActionTypes.ADD_USER: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case UserActionTypes.UPDATE_USER: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case UserActionTypes.FETCH_USERS_BY_ROLE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case UserActionTypes.FETCH_USERS:
      return { ...state, loading: true };
    case UserActionTypes.FETCH_USER_BY_ID:
      return { ...state, loading: true };
    case UserActionTypes.FETCH_USERS_BY_ROLE:
      return { ...state, loading: true };
    case UserActionTypes.ADD_USER:
      return { ...state, loading: true };
    case UserActionTypes.UPDATE_USER:
      return { ...state, loading: true };
    case UserActionTypes.DELETE_USER:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default UserReducer;
