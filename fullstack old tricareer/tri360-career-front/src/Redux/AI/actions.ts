// constants
import { AiActionTypes } from './constants';

export type AiActionType = {
    type:
    | AiActionTypes.AI_RESPONSE_SUCCESS
    | AiActionTypes.AI_RESPONSE_ERROR
    | AiActionTypes.POST_AI
    | AiActionTypes.FETCH_AI
    payload: {} | string;
};



export const AiResponseSuccess = (actionType: string, data: any | {}): AiActionType => ({
    type: AiActionTypes.AI_RESPONSE_SUCCESS,
    payload: { actionType, data },
});
// common error
export const AiResponseError = (actionType: string, error: string): AiActionType => ({
    type: AiActionTypes.AI_RESPONSE_ERROR,
    payload: { actionType, error },
});

export const PostAIAction = (data : any): AiActionType => ({
    type: AiActionTypes.POST_AI,
    payload: {data},
});

export const FetchAIAction = (): AiActionType => ({
    type: AiActionTypes.FETCH_AI,
    payload: {},
});