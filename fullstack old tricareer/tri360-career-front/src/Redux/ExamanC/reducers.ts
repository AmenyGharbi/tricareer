// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { ExamanActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    Examans: [],
    ExamanById: null,
    loading: false,
};


type ExamanActionType = {
    type:
    | ExamanActionTypes.EXAMAN_RESPONSE_SUCCESS
    | ExamanActionTypes.EXAMAN_RESPONSE_ERROR
    | ExamanActionTypes.FETCH_EXAMAN
    | ExamanActionTypes.FETCH_EXAMANBYID
    | ExamanActionTypes.POST_EXAMAN
    | ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN
    | ExamanActionTypes.PUT_EXAMAN
    | ExamanActionTypes.POST_DETAIL_EXAMAN
    | ExamanActionTypes.POST_EXAMANWITHQUESTIONS
    |ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN
    | ExamanActionTypes.DELETE_EXAMAN
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    Examans: any[],
    ExamanById: any,
    loading: boolean,

};

const ExamanCReduce = (state: State = INIT_STATE, action: ExamanActionType): any => {
    switch (action.type) {
        case ExamanActionTypes.EXAMAN_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case ExamanActionTypes.FETCH_EXAMAN: {
                    return {
                        ...state,
                        Examans: action.payload.data,
                        loading: false,
                    };
                }

                case ExamanActionTypes.FETCH_EXAMANBYID: {
                    return {
                        ...state,
                        ExamanById: action.payload.data,
                        loading: false,
                    };
                }

                case ExamanActionTypes.POST_EXAMAN: {
                    return {
                        ...state,
                        loading: false,
                    };
                }


                case ExamanActionTypes.PUT_EXAMAN: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case ExamanActionTypes.POST_EXAMANWITHQUESTIONS: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case ExamanActionTypes.POST_DETAIL_EXAMAN: {
                    return {
                        ...state,
                        loading: false,
                    };
                }

                default:
                    return { ...state };
            }

        case ExamanActionTypes.EXAMAN_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case ExamanActionTypes.FETCH_EXAMAN: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case ExamanActionTypes.FETCH_EXAMANBYID: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }

                case ExamanActionTypes.POST_EXAMAN: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }

                case ExamanActionTypes.PUT_EXAMAN: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case ExamanActionTypes.FETCH_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.FETCH_EXAMANBYID:
            return { ...state, loading: true };
        case ExamanActionTypes.POST_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.POST_EXAMANWITHQUESTIONS:
            return { ...state, loading: true };
        case ExamanActionTypes.PUT_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.DELETE_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN:
            return { ...state, loading: true };
        case ExamanActionTypes.POST_DETAIL_EXAMAN:
            return { ...state, loading: true };

        default:
            return { ...state };
    }
};

export default ExamanCReduce;   
