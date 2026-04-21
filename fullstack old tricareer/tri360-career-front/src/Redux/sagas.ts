import { all } from 'redux-saga/effects';
import authSaga from './auth/saga';
import SectionCSaga from './SectionC/saga';
import QuestionCSaga from './QuestionC/saga';
import AnswerSaga from './Answers/saga';
import ExamanCSaga from './ExamanC/saga';
import ApplicationCSaga from './Application/saga';
import HistAppCSaga from './Histapp/saga';
import PiplineCSaga from './Pipline/saga';

import RecProcessCSaga from './RecProcess/saga';
import SessionSaga from './Session/saga';
import LevelSaga from './Levels/saga';
import ReponseDetailSaga from './ResponseDetail/saga';
import ReponseValueSaga from './ResponseValue/saga';
import AiSaga from './AI/saga';
import roleSaga from './Role/saga';
import statusSaga from './Status/saga';
import userSaga from './Users/saga';
import CommentSaga from './Comment/saga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    SectionCSaga(),
    QuestionCSaga(),
    AnswerSaga(),
    ExamanCSaga(),
    ApplicationCSaga(),
    HistAppCSaga(),
    PiplineCSaga(),

    RecProcessCSaga(),
    SessionSaga(),
    LevelSaga(),
    ReponseDetailSaga(),
    ReponseValueSaga(),
    AiSaga(),
    roleSaga(),
    statusSaga(),
    userSaga(),
    CommentSaga(),
  ]);
}
