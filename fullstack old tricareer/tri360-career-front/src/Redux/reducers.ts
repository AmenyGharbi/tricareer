import { combineReducers } from 'redux';
import themeConfigSlice from '../store/themeConfigSlice';
import Auth from './auth/reducers';
import SectionCReduce from './SectionC/reducers';
import QuestionCReduce from './QuestionC/reducers';
import AnswerReduce from './Answers/reducers';
import ExamanCReduce from './ExamanC/reducers';
import ApplicationCReduce from './Application/reducers';
import PiplineCReduce from './Pipline/reducers';
import HISTAPPCReduce from './Histapp/reducers';

import RecProcessCReduce from './RecProcess/reducers';
import SessionReduce from './Session/reducers';
import LevelReduce from './Levels/reducers';
import ResponseDetailReduce from './ResponseDetail/reducers';
import ResponseValueEReduce from './ResponseValue/reducers';
import AiReduce from './AI/reducers';
import RoleReducer from './Role/reducers';
import LevelReducer from './Levels/reducers';
import StatusReducer from './Status/reducers';
import UserReducer from './Users/reducers';
import CommentReducer from './Comment/reducers';

export default combineReducers({
  themeConfig: themeConfigSlice,
  Auth,
  SectionCReduce,
  QuestionCReduce,
  AnswerReduce,
  ExamanCReduce,
  ApplicationCReduce,
  HISTAPPCReduce,
  PiplineCReduce,

  RecProcessCReduce,
  SessionReduce,
  LevelReduce,
  ResponseDetailReduce,
  ResponseValueEReduce,
  AiReduce,
  RoleReducer,
  LevelReducer,
  StatusReducer,
  UserReducer,
  CommentReducer,
});
