import { all, fork, put, takeEvery, call } from 'redux-saga/effects';
import { SagaIterator } from '@redux-saga/core';

// apicore
// helpers
import { AfetchSection, Agetsectionbyid, AgetsectionbyExamanid, Agetsectiondispobyexamanid, APostSection } from '../../helpers/';

import { SectionActionTypes, SectionActionTypesMsg } from './constants';
import { SectionResponseError, SectionResponseSuccess } from './actions';
import { ADeleteSection, APutSection } from '../../helpers/api/Section';

function* SfetchSectionsaga(): SagaIterator {
  try {
    const response = yield call(AfetchSection);
    const Section = response.data;
    yield put(SectionResponseSuccess(SectionActionTypes.FETCH_SECTION, Section));
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.FETCH_SECTION, error));
  }
}

function* SfetchSectionByidsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(Agetsectionbyid, payload.IdSection);
    const Section = response.data;
    yield put(SectionResponseSuccess(SectionActionTypes.FETCH_SECTIONBYID, Section));
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.FETCH_SECTIONBYID, error));
  }
}

export function* SfetchSectionByidExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(AgetsectionbyExamanid, payload.ExamanId);
    const Section = response.data;

    yield put(SectionResponseSuccess(SectionActionTypes.FETCH_SECTION_BYEXAMANID, Section));
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.FETCH_SECTION_BYEXAMANID, error));
  }
}

function* SfetchSectionDispoByidExamansaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(Agetsectiondispobyexamanid, payload.ExamanId);
    const Section = response.data;
    yield put(SectionResponseSuccess(SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID, Section));
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID, error));
  }
}

function* SPostSectionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(APostSection, payload.Data);
    const rep = response.data;

    yield put(SectionResponseSuccess(SectionActionTypes.POST_SECTION, rep, SectionActionTypesMsg.POST_SECTION_MSG));
    yield call(SfetchSectionsaga);
    yield put(SectionResponseSuccess(SectionActionTypes.CURRENT_SECTION_ID, rep.idSection));
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.POST_SECTION, error));
  }
}

function* SPutSectionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(APutSection, payload.Data);
    const rep = response.data;
    yield put(SectionResponseSuccess(SectionActionTypes.PUT_SECTION, rep, SectionActionTypesMsg.PUT_SECTION_MSG));
    yield call(SfetchSectionsaga);
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.PUT_SECTION, error));
  }
}

function* SDeleteSectionsaga({ payload, type }: any): SagaIterator {
  try {
    const response = yield call(ADeleteSection, payload.Sectionid);
    const rep = response.data;
    yield put(SectionResponseSuccess(SectionActionTypes.DELETE_SECTION, rep));
    yield call(SfetchSectionsaga);
  } catch (error: any) {
    yield put(SectionResponseError(SectionActionTypes.DELETE_SECTION, error));
  }
}

export function* watchFetchSection() {
  yield takeEvery(SectionActionTypes.FETCH_SECTION, SfetchSectionsaga);
}
export function* watchFetchSectionbYId() {
  yield takeEvery(SectionActionTypes.FETCH_SECTIONBYID, SfetchSectionByidsaga);
}
export function* watchFetchSectionbYIdExaman() {
  yield takeEvery(SectionActionTypes.FETCH_SECTION_BYEXAMANID, SfetchSectionByidExamansaga);
}
export function* watchFetchSectionDispobYIdExaman() {
  yield takeEvery(SectionActionTypes.FETCH_SECTION_DISPO_BYEXAMANID, SfetchSectionDispoByidExamansaga);
}
export function* watchPostSection() {
  yield takeEvery(SectionActionTypes.POST_SECTION, SPostSectionsaga);
}
export function* watchPutSection() {
  yield takeEvery(SectionActionTypes.PUT_SECTION, SPutSectionsaga);
}
export function* watchDeleteSection() {
  yield takeEvery(SectionActionTypes.DELETE_SECTION, SDeleteSectionsaga);
}

function* SectionCSaga() {
  yield all([
    fork(watchFetchSection),
    fork(watchFetchSectionbYId),
    fork(watchPostSection),
    fork(watchPutSection),
    fork(watchFetchSectionbYIdExaman),
    fork(watchFetchSectionDispobYIdExaman),
    fork(watchDeleteSection),
  ]);
}

export default SectionCSaga;
