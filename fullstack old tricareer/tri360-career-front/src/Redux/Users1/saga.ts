import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import {   ApiFetchUsers,
    ApiFetchUserById,
    ApiPostUser,
    ApiUpdateUser,
    ApiDeleteUser } from '../../helpers';
import { UsersResponseError, UsersResponseSuccess } from './actions';
import { UsersActionTypes } from './constants';

// apicore



function* SfetchUsersByiRolesaga({payload  , type} : any): SagaIterator {
    try {
        const response = yield call(ApiFetchUserById , payload.RoleId);
        const Users  = response.data  
        yield put(UsersResponseSuccess(UsersActionTypes.FETCH_USERS_BYROLE, Users));
    } catch (error: any) {
        yield put(UsersResponseError(UsersActionTypes.FETCH_USERS_BYROLE, error));
    }
}

export function* watchFetchUserbYIdrOLE() {
    yield takeEvery(UsersActionTypes.FETCH_USERS_BYROLE, SfetchUsersByiRolesaga);
}

function* Usersaga() {
    yield all([fork(watchFetchUserbYIdrOLE)]);
}

export default Usersaga;
