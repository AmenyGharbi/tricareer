import Role from '../../helpers/model/Role';

// constants
import { RoleActionTypes } from './constants';

const INIT_STATE = {
  roles: [],
  roleById: undefined,
  loading: false,
  error: '',
  msg: '',
  retourData: false,
};

type RoleActionType = {
  type:
    | RoleActionTypes.ROLE_RESPONSE_SUCCESS
    | RoleActionTypes.ROLE_RESPONSE_ERROR
    | RoleActionTypes.FETCH_ROLES
    | RoleActionTypes.FETCH_ROLE_BY_ID
    | RoleActionTypes.POST_ROLE
    | RoleActionTypes.PUT_ROLE
    | RoleActionTypes.DELETE_ROLE;

  payload: {
    actionType?: string;
    data?: any;
    error?: string;
    msg?: string;
  };
};

type State = {
  roles: Role[];
  roleById?: Role;
  loading: boolean;
  error: string;
  msg?: string;
  retourData: boolean;
};

const RoleReducer = (state: State = INIT_STATE, action: RoleActionType): any => {
  switch (action.type) {
    case RoleActionTypes.ROLE_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case RoleActionTypes.FETCH_ROLES: {
          return {
            ...state,
            roles: action.payload.data,
            loading: false,
            retourData: false,
            msg: '',
          };
        }

        case RoleActionTypes.FETCH_ROLE_BY_ID: {
          return {
            ...state,
            roleById: action.payload.data,
            loading: false,
            retourData: false,
            msg: '',
          };
        }

        case RoleActionTypes.POST_ROLE: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case RoleActionTypes.PUT_ROLE: {
          return {
            ...state,
            loading: false,
            retourData: action.payload.data,
            msg: action.payload.msg,
          };
        }
        case RoleActionTypes.DELETE_ROLE: {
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

    case RoleActionTypes.ROLE_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case RoleActionTypes.FETCH_ROLES:
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        case RoleActionTypes.FETCH_ROLE_BY_ID:
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        case RoleActionTypes.POST_ROLE:
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        case RoleActionTypes.PUT_ROLE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case RoleActionTypes.DELETE_ROLE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }
    case RoleActionTypes.FETCH_ROLES:
      return { ...state, loading: true };
    case RoleActionTypes.FETCH_ROLE_BY_ID:
      return { ...state, loading: true };
    case RoleActionTypes.POST_ROLE:
      return { ...state, loading: true };
    case RoleActionTypes.PUT_ROLE:
      return { ...state, loading: true };
    case RoleActionTypes.DELETE_ROLE:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default RoleReducer;
