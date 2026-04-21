// constants
import { ExamanActionTypes } from './constants';

export type ExamanActionType = {
    type:
    | ExamanActionTypes.EXAMAN_RESPONSE_SUCCESS
    | ExamanActionTypes.EXAMAN_RESPONSE_ERROR
    | ExamanActionTypes.FETCH_EXAMAN
    | ExamanActionTypes.FETCH_EXAMANBYID
    | ExamanActionTypes.POST_EXAMAN
    | ExamanActionTypes.PUT_EXAMAN
    | ExamanActionTypes.PUT_EXAMAN
    | ExamanActionTypes.POST_EXAMANWITHQUESTIONS
    | ExamanActionTypes.POST_DETAIL_EXAMAN
    | ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN
    | ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN
    | ExamanActionTypes.DELETE_EXAMAN;
    payload: {} | string;
};



// common success
export const ExamanResponseSuccess = (actionType: string, data: any | {}): ExamanActionType => ({
    type: ExamanActionTypes.EXAMAN_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const ExamanResponseError = (actionType: string, error: string): ExamanActionType => ({
    type: ExamanActionTypes.EXAMAN_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const fetchExaman = (): ExamanActionType => ({
    type: ExamanActionTypes.FETCH_EXAMAN,
    payload: {},
});

export const fetchExamanById = (IdExaman : any): ExamanActionType => ({
    type: ExamanActionTypes.FETCH_EXAMANBYID,
    payload: {IdExaman},
});



export const PostExaman = (Data: any): ExamanActionType => ({
    type: ExamanActionTypes.POST_EXAMAN,
    payload: {Data},
});

export const PutExaman = (Data: any): ExamanActionType => ({
    type: ExamanActionTypes.PUT_EXAMAN,
    payload: { Data },
});

export const DeleteExaman = (IdExaman: any): ExamanActionType => ({
    type: ExamanActionTypes.DELETE_EXAMAN,
    payload: { IdExaman },
});

export const RpostExamanwithQuestions = (Examan: any) => ({
    type: ExamanActionTypes.POST_EXAMANWITHQUESTIONS,
    payload: {Examan},
});

export const RpostDetailExaman = (Examan: any) => ({
    type: ExamanActionTypes.POST_DETAIL_EXAMAN,
    payload: {Examan},
});

export const DeleteSectionDetailExaman = (data: any): ExamanActionType => ({
    type: ExamanActionTypes.DELETE_SECTION_DETAIL_EXAMAN,
    payload: { data },
});
export const DeleteQuestionDetailExaman = (data: any): ExamanActionType => ({
    type: ExamanActionTypes.DELETE_QUESTION_DETAIL_EXAMAN,
    payload: { data },
});