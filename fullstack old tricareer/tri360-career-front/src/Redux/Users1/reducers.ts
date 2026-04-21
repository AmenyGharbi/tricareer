// apicore
import { APICore } from '../../helpers/api/apiCore';
import { UsersActionTypes } from './constants';

const api = new APICore();

const INIT_STATE = {
    UsersByRoleId: [],
    loading: false,
};


type UsersActionType = {
    type:
    | UsersActionTypes.USERS_RESPONSE_SUCCESS
    | UsersActionTypes.USERS_RESPONSE_ERROR
    | UsersActionTypes.FETCH_USERS_BYROLE
    payload: {
        actionType?: string;
        data?: any;
        error?: string;
    };
};

type State = {
    UsersByRoleId: any[],
    loading?: boolean;

};

const UsersReduce = (state: State = INIT_STATE, action: UsersActionType): any => {
    switch (action.type) {
        case UsersActionTypes.USERS_RESPONSE_SUCCESS:
            switch (action.payload.actionType) {
                case UsersActionTypes.FETCH_USERS_BYROLE: {
                    return {
                        ...state,
                        UsersByRoleId : action.payload.data,
                        loading: false,
                    };
                }
                default:
                    return { ...state };
            }

        case UsersActionTypes.USERS_RESPONSE_ERROR:
            switch (action.payload.actionType) {
                case UsersActionTypes.FETCH_USERS_BYROLE: {
                    return {
                        ...state,
                        error: action.payload.error,
                        loading: false,
                    };
                }
             
                default:
                    return { ...state };
            }

        case UsersActionTypes.FETCH_USERS_BYROLE:
            return { ...state, loading: true };

        default:
            return { ...state };
    }
};

export default UsersReduce;   
