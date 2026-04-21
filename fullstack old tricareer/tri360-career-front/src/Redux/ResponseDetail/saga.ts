import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';
import { ReponseDetailResponseSuccess } from './actions';
import { ReponseDetailActionTypes } from './constants';
import { FetchResponseDetailByIdApplication, PostResponseDetail } from '../../helpers';

function* SPostReponseDetail({ payload }: any): SagaIterator {
    try {
        const response = yield call(PostResponseDetail, payload.data);
        const Rep = response.data
        yield put(ReponseDetailResponseSuccess(ReponseDetailActionTypes.POST_RESPONSEDETAIL, Rep));
    } catch (error: any) {
        yield put(ReponseDetailResponseSuccess(ReponseDetailActionTypes.POST_RESPONSEDETAIL, error));
    }
}
function* SfetchlResponeDetailyIdAppsaga({payload} : any): SagaIterator {
    try {
        const response = yield call(FetchResponseDetailByIdApplication , payload.IdApp);
        const App = response.data
        yield put(ReponseDetailResponseSuccess(ReponseDetailActionTypes.POST_RESPONSEDETAIL, App));
    } catch (error: any) {
        yield put(ReponseDetailResponseSuccess(ReponseDetailActionTypes.POST_RESPONSEDETAIL, error));
    }
}


export function* watchPostReponseDetail() {
    yield takeEvery(ReponseDetailActionTypes.POST_RESPONSEDETAIL, SPostReponseDetail);
}

export function* watchFetchReponseDetailByApp() {
    yield takeEvery(ReponseDetailActionTypes.FETCH_RESPONSEDETAIL, SfetchlResponeDetailyIdAppsaga);
}
function* ReponseDetailSaga() {
    yield all([fork(watchPostReponseDetail)  , fork(watchFetchReponseDetailByApp)]);
}

export default ReponseDetailSaga;
