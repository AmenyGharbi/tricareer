// constants
import { Session } from '../../helpers';
import { SessionActionTypes } from './constants';

export type SessionActionType = {
  type:
    | SessionActionTypes.SESSION_RESPONSE_SUCCESS
    | SessionActionTypes.SESSION_RESPONSE_ERROR
    | SessionActionTypes.FETCH_SESSION_BY_ID
    | SessionActionTypes.FETCH_SESSIONS
    | SessionActionTypes.RESETLINK
    | SessionActionTypes.PUT_SESSION
    | SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION
    | SessionActionTypes.FETCH_SESSIONS_BY_IDAPP
    | SessionActionTypes.POST_SESSION
    | SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS;
  payload: {} | string;
};

export const SessionResponseSuccess = (actionType: string, data: any, msg?: string): SessionActionType => ({
  type: SessionActionTypes.SESSION_RESPONSE_SUCCESS,
  payload: { actionType, data, msg },
});
// common error
export const SessionResponseError = (actionType: string, error: string): SessionActionType => ({
  type: SessionActionTypes.SESSION_RESPONSE_ERROR,
  payload: { actionType, error },
});

export const fetchSessions = (): SessionActionType => ({
  type: SessionActionTypes.FETCH_SESSIONS,
  payload: {},
});
export const fetchSessionById = (SessionId: any): SessionActionType => ({
  type: SessionActionTypes.FETCH_SESSION_BY_ID,
  payload: { SessionId },
});
export const resetLink = (): SessionActionType => ({
  type: SessionActionTypes.RESETLINK,
  payload: {},
});
export const PostSession = (Session: any): SessionActionType => ({
  type: SessionActionTypes.POST_SESSION,
  payload: { Session },
});

export const PostNewSessionForSameRecProcess = (Session: Session): SessionActionType => ({
  type: SessionActionTypes.POST_NEW_SESSION_FOR_SAME_RECPROCESS,
  payload: Session,
});

export const PutSession = (Session: any): SessionActionType => ({
  type: SessionActionTypes.PUT_SESSION,
  payload: { Session },
});

export const fetchGetResponseDetailWithScoreByIdSession = (ID_ENCRYPT: string): SessionActionType => ({
  type: SessionActionTypes.GET_RESPONSE_DETAIL_WITH_SCORRE_BY_ID_SESSION,
  payload: { ID_ENCRYPT },
});
export const fetchGetSessionAllByIdApp = (idApp: number): SessionActionType => ({
  type: SessionActionTypes.FETCH_SESSIONS_BY_IDAPP,
  payload: { idApp },
});
