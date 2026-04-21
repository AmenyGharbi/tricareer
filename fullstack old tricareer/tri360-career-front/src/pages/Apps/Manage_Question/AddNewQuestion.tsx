import { IconMenu } from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import Dropdown from '../../../components/Dropdown';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../Redux/store';
import { IoMdRadioButtonOn } from 'react-icons/io';
import { IoIosCheckboxOutline } from 'react-icons/io';
import IconTrash from '../../../components/Icon/IconTrash';
import { useNavigate, useParams } from 'react-router-dom';
import { DeleteQuestion, fetchQuestionByIdSection, NewQuestionId, PostAnswerAction, PostQuestionWithAnswers, PutQuestionWithAnswers } from '../../../Redux/actions';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { RiTimerLine } from 'react-icons/ri';
import { HiOutlineClipboardDocumentList } from 'react-icons/hi2';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { IoCloseSharp } from 'react-icons/io5';
import { LuChevronsUpDown } from 'react-icons/lu';
import SideBarQuestion from './SideBarQuestion';
import AnswerContainer from './AnswerContainer';
import IconArrowsActionUndo from '../../../components/Icon/newIcon/IconArrowsActionUndo';
import IconSave from '../../../components/Icon/IconSave';

const AddNewQuestion = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [showSectionMenu, setshowSectionMenu] = useState<boolean>(false);
  const [CurrentSectionId, setCurrentSectionId] = useState<number>();
  const [Currquestion, setCurrquestion] = useState<number | null>(0);
  const [CurrquestionType, setCurrquestionType] = useState<any>();
  const [list, setlist] = useState<any[]>([]);
  const [NameQuestionString, setNameQuestionString] = useState<any[]>([]);

  const { QuestionInfo, LevelInfo } = useSelector((state: any) => ({
    QuestionInfo: state.QuestionCReduce,
    LevelInfo: state.LevelReduce,
  }));

  useEffect(() => {
    setCurrentSectionId(parseInt(id!));
    dispatch(fetchQuestionByIdSection(parseInt(id!)));
    dispatch(NewQuestionId(null));
  }, [id]);

  useEffect(() => {
    setlist(QuestionInfo.QuestionByIdSection);
  }, [QuestionInfo]);

  useEffect(() => {
    setCurrquestion(QuestionInfo.Newquestionid);
  }, [QuestionInfo.Newquestionid]);

  const postEditedData = () => {
    const newdata = list.map((item: any) => ({
      question: {
        idQuestion: item.idQuestion,
        nameQuestion: item.nameQuestion,
        durée: item.durée,
        score: item.score.toString(),
        idSection: item.idSection,
        idLevel: 0,
        active: true,
      },
      answers: item.answers.map((Ans: any) => ({
        id: Ans.id,
        label: Ans.label,
        type: Ans.type,
        name: Ans.name,
        isCorrect: Ans.isCorrect === true || Ans.isCorrect === 1 ? 1 : 0,
      })),
    }));

    newdata.map((data: any) => {
      dispatch(PutQuestionWithAnswers({ Data: data, idSection: CurrentSectionId }));
    });
    navigate('/SectionManagement');
  };

  const fncsetshowSectionMenu = (data: any) => {
    setshowSectionMenu(data);
  };
  const fncsetCurrquestionType = (data: any) => {
    setCurrquestionType(data);
  };
  const fncsetNameQuestionString = (data: any) => {
    setNameQuestionString(data);
  };
  return (
    <>
      <div className="flex items-center bg-white py-[20px] px-[30px] w-full mb-2 justify-between rounded-[5px]">
        <div className="flex items-center gap-10">
          <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
          <div className="flex flex-col gap-1">
            <div>
              <span className="font-bold text-lg">Gestion Des Questions</span>
            </div>
            <p className="text-gary-200">Sélectionnez les types de questions appropriés et ajoutez des questions à votre sujet.</p>
          </div>
        </div>
        <div className="">
          <button className=" bg-gray-100 p-2 rounded-[10px] hover:bg-gray-200" onClick={postEditedData}>
            <IconSave fill={false} duotone={true} className="text-primary h-5 w-5 " />
          </button>
        </div>
      </div>

      <div className="flex panel p-0 relative h-[calc(100vh_-_250px)]  border-solid border-[1px]">
        <SideBarQuestion
          showSectionMenu={showSectionMenu}
          setshowSectionMenu={fncsetshowSectionMenu}
          list={list}
          NameQuestionString={NameQuestionString}
          Currquestion={Currquestion}
          setCurrquestionType={fncsetCurrquestionType}
          CurrentSectionId={CurrentSectionId}
        />

        <AnswerContainer
          list={list}
          setshowSectionMenu={fncsetshowSectionMenu}
          Currquestion={Currquestion}
          CurrentSectionId={CurrentSectionId}
          setNameQuestionString={fncsetNameQuestionString}
          NameQuestionString={NameQuestionString}
          CurrquestionType={CurrquestionType}
        />
      </div>
    </>
  );
};
export default AddNewQuestion;
