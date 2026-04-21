// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { ApplicationActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  Applications: [],
  loading: false,
  Applicationbyid: null,
  cvUrl: null,
};

type ApplicationActionType = {
  type:
    | ApplicationActionTypes.APPLICATION_RESPONSE_SUCCESS
    | ApplicationActionTypes.APPLICATION_RESPONSE_ERROR
    | ApplicationActionTypes.FETCH_APPLICATION
    | ApplicationActionTypes.PUT_APPLICATION
    | ApplicationActionTypes.FETCH_JOBPOSTING
    | ApplicationActionTypes.DISPALY_CV
    | ApplicationActionTypes.DISPALY_CV_RESET
    | ApplicationActionTypes.POST_APPLICATION
    | ApplicationActionTypes.FETCH_APPLICATION_BY_ID;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
  };
};

type State = {
  Applications: any[];
  loading: boolean;
  Applicationbyid: any;
  cvUrl: any;
};

const ApplicationCReduce = (state: State = INIT_STATE, action: ApplicationActionType): any => {
  switch (action.type) {
    case ApplicationActionTypes.DISPALY_CV_RESET: {
      return {
        ...state,
        cvUrl: null,
      };
    }
    case ApplicationActionTypes.APPLICATION_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case ApplicationActionTypes.FETCH_APPLICATION: {
          return {
            ...state,
            Applications: action.payload.data,
            loading: false,
          };
        }
        case ApplicationActionTypes.FETCH_JOBPOSTING: {
          return {
            ...state,
            JobPosting: action.payload.data,
            loading: false,
          };
        }
        case ApplicationActionTypes.FETCH_APPLICATION_BY_ID: {
          return {
            ...state,
            Applicationbyid: action.payload.data,
            loading: false,
          };
        }
        case ApplicationActionTypes.DISPALY_CV: {
          return {
            ...state,
            cvUrl: action.payload.data,
            loading: false,
          };
        }
        case ApplicationActionTypes.POST_APPLICATION: {
          return {
            ...state,
            loading: false,
          };
        }
        case ApplicationActionTypes.PUT_APPLICATION: {
          return {
            ...state,
            loading: false,
          };
        }
        default:
          return { ...state };
      }

    case ApplicationActionTypes.APPLICATION_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case ApplicationActionTypes.FETCH_APPLICATION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case ApplicationActionTypes.FETCH_APPLICATION_BY_ID: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case ApplicationActionTypes.FETCH_JOBPOSTING: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case ApplicationActionTypes.POST_APPLICATION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case ApplicationActionTypes.PUT_APPLICATION: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }

        default:
          return { ...state };
      }

    case ApplicationActionTypes.FETCH_APPLICATION:
      return { ...state, loading: true };
    case ApplicationActionTypes.DISPALY_CV:
      return { ...state, loading: true };
    case ApplicationActionTypes.FETCH_JOBPOSTING:
      return { ...state, loading: true };
    case ApplicationActionTypes.POST_APPLICATION:
      return { ...state, loading: true };
    case ApplicationActionTypes.PUT_APPLICATION:
      return { ...state, loading: true };
    case ApplicationActionTypes.FETCH_APPLICATION_BY_ID:
      return { ...state, loading: true };
    default:
      return { ...state };
  }
};

export default ApplicationCReduce;
