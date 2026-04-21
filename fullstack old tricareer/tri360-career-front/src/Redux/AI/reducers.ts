// apicore
import { APICore } from '../../helpers/api/apiCore';
import { AiActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    loading: false,
    Ais: [],
    AiRes : null
};


type AiActionType = {
    type:
    | AiActionTypes.AI_RESPONSE_SUCCESS
    | AiActionTypes.AI_RESPONSE_ERROR
    | AiActionTypes.POST_AI
    | AiActionTypes.FETCH_AI
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    Ais: any[]
    AiRes: any
    loading?: boolean;

};

const AiReduce = (state: State = INIT_STATE, action: AiActionType): any => {
    switch (action.type) {
        case AiActionTypes.AI_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case AiActionTypes.POST_AI: {
                    return {
                        ...state,
                        AiRes: action.payload.data,
                        loading: false,
                    };
                }
                case AiActionTypes.FETCH_AI: {
                    return {
                        ...state,
                        Ais: action.payload.data,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case AiActionTypes.AI_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case AiActionTypes.POST_AI: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case AiActionTypes.FETCH_AI: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }
        case AiActionTypes.POST_AI:
            return { ...state, loading: true };
        case AiActionTypes.FETCH_AI:
            return { ...state, loading: true };
        default:
            return { ...state };
    }
};

export default AiReduce;   
