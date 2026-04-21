// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { QuestionActionTypes } from './constants';
import { CurrSectionID } from './actions';

const api = new APICore();

const INIT_STATE = {
    QuestionToEditData:null,
    EditQuestion : false,
    CurrSectionId: null,
    Questions: [],
    CurrQuestion: null,
    QuestionById: null,
    QuestionByIdSection: [],
    loading: false,
    Newquestionid : null
};


type QuestionActionType = {
    type:
    | QuestionActionTypes.QUESTION_RESPONSE_SUCCESS
    | QuestionActionTypes.QUESTION_RESPONSE_ERROR
    | QuestionActionTypes.FETCH_QUESTION
    | QuestionActionTypes.FETCH_QUESTIONBYID
    | QuestionActionTypes.FETCH_QUESTION_BYIDSECTION
    | QuestionActionTypes.POST_QUESTION
    | QuestionActionTypes.PUT_QUESTION
    | QuestionActionTypes.DELETE_QUESTION
    | QuestionActionTypes.RESET
    | QuestionActionTypes.EDITQUESTION
    | QuestionActionTypes.QUESTIONTOEDITDATA
    | QuestionActionTypes.CURRSECTIONID
    | QuestionActionTypes.NEW_QUESTION_ID
    | QuestionActionTypes.POST_QUESTION_WITH_ANSWERS;
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    EditQuestion  : boolean,
    QuestionToEditData: any,
    CurrSectionId?: any;
    Questions?: any | [];
    QuestionById?: any
    QuestionByIdSection?: any | []
    CurrQuestion?: any
    Newquestionid?: number | null
    loading?: boolean;
    value?: boolean;

};

const QuestionCReduce = (state: State = INIT_STATE, action: QuestionActionType): any => {
    switch (action.type) {
        case QuestionActionTypes.NEW_QUESTION_ID: {
            return {
                ...state,
                Newquestionid : action.payload.data,
                loading: false,
            };
        }
        case QuestionActionTypes.EDITQUESTION: {
            return {
                ...state,
                EditQuestion: action.payload.data,
            };
        }
        case QuestionActionTypes.QUESTIONTOEDITDATA: {
            return {
                ...state,
                QuestionToEditData: action.payload.data,
            };
        }
        case QuestionActionTypes.RESET: {
            return {
                ...state,
                CurrQuestion: null,
                loading: false,
            };
        }
        case QuestionActionTypes.CURRSECTIONID: {
            return {
                ...state,
                CurrSectionID: action.payload.data,
                loading: false,
            };
        }
        case QuestionActionTypes.QUESTION_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case QuestionActionTypes.FETCH_QUESTION: {
                    return {
                        ...state,
                        Questions: action.payload.data,
                        loading: false,
                    };
                }

                case QuestionActionTypes.FETCH_QUESTIONBYID: {
                    return {
                        ...state,
                        QuestionById: action.payload.data,
                        CurrQuestion: action.payload.data,
                        loading: false,
                    };
                }
                case QuestionActionTypes.FETCH_QUESTION_BYIDSECTION: {
                    return {
                        ...state,
                        QuestionByIdSection: action.payload.data,
                        loading: false,
                    };
                }
                case QuestionActionTypes.POST_QUESTION: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
               
                case QuestionActionTypes.POST_QUESTION_WITH_ANSWERS: {
                    return {
                        ...state,
                        loading: false,
                        CurrQuestion: action.payload.data
                    };
                }
                case QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS: {
                    return {
                        ...state,
                        loading: false,
                        CurrQuestion: action.payload.data
                    };
                }
                case QuestionActionTypes.PUT_QUESTION: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case QuestionActionTypes.QUESTION_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case QuestionActionTypes.FETCH_QUESTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case QuestionActionTypes.FETCH_QUESTIONBYID: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case QuestionActionTypes.FETCH_QUESTION_BYIDSECTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case QuestionActionTypes.POST_QUESTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case QuestionActionTypes.POST_QUESTION_WITH_ANSWERS: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case QuestionActionTypes.PUT_QUESTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case QuestionActionTypes.FETCH_QUESTION:
            return { ...state, loading: true };
        case QuestionActionTypes.FETCH_QUESTIONBYID:
            return { ...state, loading: true };
        case QuestionActionTypes.FETCH_QUESTION_BYIDSECTION:
            return { ...state, loading: true };
        case QuestionActionTypes.POST_QUESTION:
            return { ...state, loading: true };
        case QuestionActionTypes.POST_QUESTION_WITH_ANSWERS:
            return { ...state, loading: true };
        case QuestionActionTypes.PUT_QUESTION:
            return { ...state, loading: true };
        case QuestionActionTypes.DELETE_QUESTION:
            return { ...state, loading: true };

        default:
            return { ...state };
    }
};

export default QuestionCReduce;   
