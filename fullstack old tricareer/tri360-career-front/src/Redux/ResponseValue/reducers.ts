// apicore
import { APICore } from '../../helpers/api/apiCore';
import { ReponseValueActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
  loading: false,
  ResponseValue: [],
};

type REPONSEVALUEActionType = {
  type:
    | ReponseValueActionTypes.REPONSEVALUE_RESPONSE_SUCCESS
    | ReponseValueActionTypes.REPONSEVALUE_RESPONSE_ERROR
    | ReponseValueActionTypes.FETCH_REPONSEVALUE
    | ReponseValueActionTypes.POST_REPONSEVALUE;
  payload: {
    actionType?: string;
    data?: any;
    error?: string;
  };
};

type State = {
  ResponseValue: any[];
  loading?: boolean;
};

const ResponseValueEReduce = (state: State = INIT_STATE, action: REPONSEVALUEActionType): any => {
  switch (action.type) {
    case ReponseValueActionTypes.REPONSEVALUE_RESPONSE_SUCCESS:
      switch (action.payload.actionType) {
        case ReponseValueActionTypes.FETCH_REPONSEVALUE: {
          return {
            ...state,
            loading: false,
            ResponseValue: action.payload.data,
          };
        }
        case ReponseValueActionTypes.POST_REPONSEVALUE: {
          return {
            ...state,
            loading: false,
          };
        }
        default:
          return { ...state };
      }

    case ReponseValueActionTypes.REPONSEVALUE_RESPONSE_ERROR:
      switch (action.payload.actionType) {
        case ReponseValueActionTypes.FETCH_REPONSEVALUE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        case ReponseValueActionTypes.POST_REPONSEVALUE: {
          return {
            ...state,
            error: action.payload.error,
            loading: false,
          };
        }
        default:
          return { ...state };
      }

    case ReponseValueActionTypes.FETCH_REPONSEVALUE:
      return { ...state, loading: true };
    case ReponseValueActionTypes.POST_REPONSEVALUE:
      return { ...state, loading: true };

    default:
      return { ...state };
  }
};

export default ResponseValueEReduce;
