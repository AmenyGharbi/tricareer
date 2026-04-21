// constants
import { QuestionActionTypes } from './constants';


export const CURRSECTIONID = "CURRSECTIONID";


export type QuestionActionType = {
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
    | QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS
    | QuestionActionTypes.POST_QUESTION_WITH_ANSWERS;
    payload: {} | string;
};


export const EditQuestionB = (data : boolean) => ({
    type: QuestionActionTypes.EDITQUESTION,
    payload : {data}
});
export const QuestionToEditData = (data:any) => ({
    type: QuestionActionTypes.QUESTIONTOEDITDATA,
    payload : {data}
});

export const resetCurrQuestion = () => ({
    type: QuestionActionTypes.RESET,
});

// common success
export const QuestionResponseSuccess = (actionType: string, data: any | {}): QuestionActionType => ({
    type: QuestionActionTypes.QUESTION_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const QuestionResponseError = (actionType: string, error: string): QuestionActionType => ({
    type: QuestionActionTypes.QUESTION_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const fetchQuestion = (): QuestionActionType => ({
    type: QuestionActionTypes.FETCH_QUESTION,
    payload: {},
});

export const fetchQuestionById = (IdQuestion : any): QuestionActionType => ({
    type: QuestionActionTypes.FETCH_QUESTIONBYID,
    payload: {IdQuestion},
});


export const fetchQuestionByIdSection = (idSection : any): QuestionActionType => ({
    type: QuestionActionTypes.FETCH_QUESTION_BYIDSECTION,
    payload: {idSection},
});
export const NewQuestionId = (data : any): QuestionActionType => ({
    type: QuestionActionTypes.NEW_QUESTION_ID,
    payload: {data},
});

export const PostQuestion = (Data: any): QuestionActionType => ({
    type: QuestionActionTypes.POST_QUESTION,
    payload: {Data},
});
export const PostQuestionWithAnswers=(Data : any)=>({
    type: QuestionActionTypes.POST_QUESTION_WITH_ANSWERS , 
    payload : {Data}
})
export const PutQuestionWithAnswers=(Data : any)=>({
    type: QuestionActionTypes.PUT_QUESTION_WITH_ANSWERS , 
    payload : Data
})
export const PutQuestion = (Data: any): QuestionActionType => ({
    type: QuestionActionTypes.PUT_QUESTION,
    payload: { Data },
});

export const DeleteQuestion = (IdQuestion: any): QuestionActionType => ({
    type: QuestionActionTypes.DELETE_QUESTION,
    payload: { IdQuestion },
});

export const CurrSectionID = (data : any): QuestionActionType => ({
    type: QuestionActionTypes.CURRSECTIONID,
    payload : {data}
});