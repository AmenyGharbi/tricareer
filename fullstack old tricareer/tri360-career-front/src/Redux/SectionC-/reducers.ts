// apicore
import { error } from 'console';
import { APICore } from '../../helpers/api/apiCore';

// constants
import { SectionActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    CurrentSectionId : 0,
    Section: [],
    SectionDispoByIdExaman: [],
    SectionById: null,
    SectionByIdExaman: null,
    loading: false,
};

type SectionActionType = {
    type:
    | SectionActionTypes.SECTION_RESPONSE_SUCCESS
    | SectionActionTypes.SECTION_RESPONSE_ERROR
    | SectionActionTypes.FETCH_SECTION
    | SectionActionTypes.FETCH_SECTIONBYID
    | SectionActionTypes.POST_SECTION
    | SectionActionTypes.PUT_SECTION
    | SectionActionTypes.CURRENT_SECTION_ID
    | SectionActionTypes.DELETE_SECTION
    | SectionActionTypes.FETCH_SECTION_BYEXAMANID
    | SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID;
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    CurrentSectionId : number,
    Section: any,
    SectionDispoByIdExaman: any,
    SectionByIdExaman: null,
    loading?: boolean;
};

const SectionCReduce = (state: State = INIT_STATE, action: SectionActionType): any => {
    switch (action.type) {
        case SectionActionTypes.SECTION_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case SectionActionTypes.FETCH_SECTION: {
                    return {
                        ...state,
                        loading: false,
                        Section: action.payload.data
                    };
                }
                case SectionActionTypes.CURRENT_SECTION_ID: {
                    return {
                        ...state,
                        loading: false,
                        CurrentSectionId: action.payload.data
                    };
                }
                case SectionActionTypes.FETCH_SECTIONBYID: {
                    return {
                        ...state,
                        loading: false,
                        SectionById: action.payload.data
                    };
                }
                case SectionActionTypes.FETCH_SECTION_BYEXAMANID: {
                    return {
                        ...state,
                        loading: false,
                        SectionByIdExaman: action.payload.data

                    };
                }
                case SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID: {
                    return {
                        ...state,
                        loading: false,
                        SectionDispoByIdExaman: action.payload.data
                    };
                }
                case SectionActionTypes.POST_SECTION: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case SectionActionTypes.PUT_SECTION: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                case SectionActionTypes.DELETE_SECTION: {
                    return {
                        ...state,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case SectionActionTypes.SECTION_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case SectionActionTypes.FETCH_SECTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.FETCH_SECTIONBYID: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.FETCH_SECTION_BYEXAMANID: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID: {
                    return {
                        ...state,
                        registerError: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.POST_SECTION: {
                    return {
                        ...state,
                        registerError: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.PUT_SECTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                case SectionActionTypes.DELETE_SECTION: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case SectionActionTypes.FETCH_SECTION:
            return { ...state, loading: true};
        case SectionActionTypes.FETCH_SECTIONBYID:
            return { ...state, loading: true };
        case SectionActionTypes.FETCH_SECTION_BYEXAMANID:
            return { ...state, loading: true };
        case SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID:
            return { ...state, loading: true};
        case SectionActionTypes.POST_SECTION:
            return { ...state, loading: true};
        case SectionActionTypes.PUT_SECTION:
            return { ...state, loading: true};
        case SectionActionTypes.DELETE_SECTION:
            return {
                ...state,
                loading: false,
                error: false,
            };
        default:
            return { ...state };
    }
};

export default SectionCReduce;   
