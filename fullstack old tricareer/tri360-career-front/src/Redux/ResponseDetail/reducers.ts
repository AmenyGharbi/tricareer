// apicore
import { APICore } from '../../helpers/api/apiCore';
import { ReponseDetailActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    ResponseDetail:[],
    loading: false,
};


type RESPONSEDETAILActionType = {
    type:
    | ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_SUCCESS
    | ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_ERROR
    | ReponseDetailActionTypes.FETCH_RESPONSEDETAIL
    | ReponseDetailActionTypes.POST_RESPONSEDETAIL
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    ResponseDetail : any[]
    loading?: boolean;
};

const ResponseDetailReduce = (state: State = INIT_STATE, action: RESPONSEDETAILActionType): any => {
    switch (action.type) {
        case ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case ReponseDetailActionTypes.FETCH_RESPONSEDETAIL: {
                    return {
                        ...state,
                        loading: false,
                        ResponseDetail : action.payload.data

                    };
                }
                case ReponseDetailActionTypes.POST_RESPONSEDETAIL: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case ReponseDetailActionTypes.RESPONSEDETAIL_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case ReponseDetailActionTypes.FETCH_RESPONSEDETAIL: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case ReponseDetailActionTypes.POST_RESPONSEDETAIL: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case ReponseDetailActionTypes.FETCH_RESPONSEDETAIL:
            return { ...state, loading: true };
        case ReponseDetailActionTypes.POST_RESPONSEDETAIL:
            return { ...state, loading: true };

        default:
            return { ...state };
    }
};

export default ResponseDetailReduce;   
