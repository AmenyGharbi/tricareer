// Import constants

import { Level } from '../../helpers';
import { LevelActionTypes } from './constants';

export type LevelActionType = {
  type:
    | LevelActionTypes.LEVEL_RESPONSE_SUCCESS
    | LevelActionTypes.LEVEL_RESPONSE_ERROR
    | LevelActionTypes.FETCH_LEVELS
    | LevelActionTypes.FETCH_LEVEL_BY_ID
    | LevelActionTypes.POST_LEVEL
    | LevelActionTypes.DELETE_LEVEL
    | LevelActionTypes.PUT_LEVEL;
  payload: {} | string;
};

// Success and error actions
export const LevelResponseSuccess = (actionType: string, data: any, msg?: string): LevelActionType => ({
  type: LevelActionTypes.LEVEL_RESPONSE_SUCCESS,
  payload: { actionType, data, msg },
});

export const LevelResponseError = (actionType: string, error: string): LevelActionType => ({
  type: LevelActionTypes.LEVEL_RESPONSE_ERROR,
  payload: { actionType, error },
});

// Basic CRUD actions
export const fetchLevels = (): LevelActionType => ({
  type: LevelActionTypes.FETCH_LEVELS,
  payload: {},
});
export const fetchLevelById = (levelId: number): LevelActionType => ({
  type: LevelActionTypes.FETCH_LEVEL_BY_ID,
  payload: levelId,
});
export const postLevel = (level: Level): LevelActionType => ({
  type: LevelActionTypes.POST_LEVEL,
  payload: level,
});
export const putLevel = (level: Level): LevelActionType => ({
  type: LevelActionTypes.PUT_LEVEL,
  payload: level,
});
export const deleteLevel = (levelId: number): LevelActionType => ({
  type: LevelActionTypes.DELETE_LEVEL,
  payload: levelId,
});
