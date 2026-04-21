// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { HistAppActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    HISTAPPs: [],
    loading: false,
};


type HistAppActionType = {
    type:
    | HistAppActionTypes.HISTAPP_RESPONSE_SUCCESS
    | HistAppActionTypes.HISTAPP_RESPONSE_ERROR
    | HistAppActionTypes.FETCH_HISTAPP
    | HistAppActionTypes.FETCH_HISTAPP_BY_ID
    | HistAppActionTypes.PUT_HISTAPP
    | HistAppActionTypes.POST_HISTAPP;
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    HISTAPPs: any[],
    loading: boolean,

};

const HISTAPPCReduce = (state: State = INIT_STATE, action: HistAppActionType): any => {
    switch (action.type) {
        case HistAppActionTypes.HISTAPP_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case HistAppActionTypes.FETCH_HISTAPP: {
                    return {
                        ...state,
                        HISTAPPs: action.payload.data,
                        loading: false,
                    };
                }
                case HistAppActionTypes.FETCH_HISTAPP_BY_ID: {
                    return {
                        ...state,
                        HISTAPPs: action.payload.data,
                        loading: false,
                    };
                }
                case HistAppActionTypes.POST_HISTAPP: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case HistAppActionTypes.PUT_HISTAPP: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case HistAppActionTypes.HISTAPP_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case HistAppActionTypes.FETCH_HISTAPP: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case HistAppActionTypes.POST_HISTAPP: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case HistAppActionTypes.PUT_HISTAPP: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }

                default:
                    return { ...state };
            }

        case HistAppActionTypes.FETCH_HISTAPP:
            return { ...state, loading: true };
            case HistAppActionTypes.FETCH_HISTAPP_BY_ID:
            return { ...state, loading: true };
        case HistAppActionTypes.POST_HISTAPP:
            return { ...state, loading: true };
        case HistAppActionTypes.PUT_HISTAPP:
            return { ...state, loading: true };
        default:
            return { ...state };
    }
};

export default HISTAPPCReduce;   
