// apicore
import { APICore } from '../../helpers/api/apiCore';
import { AnswerActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    AnswerByQuestionId: [],
    loading: false,
    NotificationNb : null
};


type AnswerActionType = {
    type:
    | AnswerActionTypes.ANSWER_RESPONSE_SUCCESS
    | AnswerActionTypes.ANSWER_RESPONSE_ERROR
    | AnswerActionTypes.FETCH_ANSWER
    | AnswerActionTypes.DELETE_ANSWER
    | AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID;
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    AnswerByQuestionId: any[],
    loading?: boolean;
    NotificationNb :any
};

const AnswerReduce = (state: State = INIT_STATE, action: AnswerActionType): any => {
    switch (action.type) {
        case AnswerActionTypes.ANSWER_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case AnswerActionTypes.FETCH_ANSWER: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case AnswerActionTypes.NOTIF: {
                    return {
                        ...state,
                        NotificationNb  : action.payload.data,
                        loading: false,
                    };
                }
                case AnswerActionTypes.DELETE_ANSWER: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case AnswerActionTypes.POST_ANSWER: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID: {
                    return {
                        ...state,
                        AnswerByQuestionId: action.payload.data,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case AnswerActionTypes.ANSWER_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case AnswerActionTypes.FETCH_ANSWER: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case AnswerActionTypes.FETCH_ANSWER:
            return { ...state, loading: true };
        case AnswerActionTypes.FETCH_ANSWER_BY_QUESTION_ID:
            return { ...state, loading: true };
        case AnswerActionTypes.DELETE_ANSWER:
            return { ...state, loading: true };

        default:
            return { ...state };
    }
};

export default AnswerReduce;   
