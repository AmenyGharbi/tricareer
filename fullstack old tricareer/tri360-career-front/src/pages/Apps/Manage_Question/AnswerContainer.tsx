import { IconMenu } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { PostAnswerAction } from '../../../Redux/actions';
import { useDispatch } from 'react-redux';
import ReactQuill from 'react-quill';
import { RiTimerLine } from 'react-icons/ri';
import { HiOutlineClipboardDocumentList } from 'react-icons/hi2';
import MaskedInput from 'react-text-mask';
import { number } from 'yup';

type AnswerContainerProps = {
  list: any;
  setshowSectionMenu: (data: any) => void;
  Currquestion: any;
  CurrentSectionId: any;
  setNameQuestionString: (data: any) => void;
  NameQuestionString: any;
  CurrquestionType: any;
};

const AnswerContainer = ({ list, setshowSectionMenu, Currquestion, CurrentSectionId, setNameQuestionString, NameQuestionString, CurrquestionType }: AnswerContainerProps) => {
  const dispatch = useDispatch();

  const [AnswersData, setAnswersData] = useState<any[]>([]);
  const [AnswersIsCorrectData, setAnswersIsCorrectData] = useState<any[]>([]);
  const [TimeQuestData, setTimeQuestData] = useState<any[]>([]);
  const [ScoreQuestionData, setScoreQuestionData] = useState<any[]>([]);
  const [CurrAns, setCurrAns] = useState<number | null>(0);

  const handleChange = (e: any, idQuestion: number) => {
    setNameQuestionString((prev: any) => [
      ...prev,
      {
        idQuestion: idQuestion,
        nameQuestion: e.target.value,
      },
    ]);
  };

  const handleAnss = (e: any, idAns: number) => {
    setCurrAns(idAns);
    const parser = new DOMParser();
    const doc = parser.parseFromString(e, 'text/html');
    setAnswersData((prev: any) => [
      ...prev,
      {
        id: idAns,
        label: doc.body.textContent,
        ReactQuilldata: e,
      },
    ]);
  };

  const handleAnssIsCorrect = (e: any, idAns: number, idQ: number) => {
    setCurrAns(idAns);
    if (e.target.type === 'radio') {
      AnswersIsCorrectData.forEach((item: any) => {
        if (item.idQuestion === idQ) {
          item.isCorrect = false;
        }
      });
    }
    setAnswersIsCorrectData((prev: any) => [
      ...prev,
      {
        idQuestion: idQ,
        id: idAns,
        isCorrect: e.target.checked,
      },
    ]);
  };

  const Answersupplémentaire = () => {
    const AnswerObject = {
      label: '',
      type: CurrquestionType,
      name: 'radio',
      idQuestion: Currquestion,
      isCorrect: 0,
    };
    dispatch(PostAnswerAction({ Answer: AnswerObject, idSection: CurrentSectionId }));
  };

  const HandleTime = (e: any, idQuestion: number) => {
    setTimeQuestData((prev: any) => [
      ...prev,
      {
        idQuestion: idQuestion,
        durée: e.target.value,
      },
    ]);
  };

  const HandleScore = (e: any, idQuestion: number) => {
    setScoreQuestionData((prev: any) => [
      ...prev,
      {
        idQuestion: idQuestion,
        score: e.target.value,
      },
    ]);
  };

  useEffect(() => {
    list.map((item: any) => {
      setNameQuestionString((prev: any) => [...prev, item]);
      setTimeQuestData((prev: any) => [...prev, item]);
      setScoreQuestionData((prev: any) => [...prev, item]);

      const CQ = NameQuestionString.findLast((n: any) => n.idQuestion === item.idQuestion);
      const TQ = TimeQuestData.findLast((n) => n.idQuestion === item.idQuestion);
      const SQ = ScoreQuestionData.findLast((n) => n.idQuestion === item.idQuestion);

      if (CQ) item.nameQuestion = CQ.nameQuestion;
      if (TQ) item.durée = TQ.durée;
      if (SQ) item.score = SQ.score;

      item.answers.map((Ans: any) => {
        setAnswersData((prev: any) => [...prev, Ans]);
        setAnswersIsCorrectData((prev: any) => [...prev, Ans]);

        Ans.label = AnswersData.findLast((an) => an.id === Ans.id)?.label !== undefined ? AnswersData.findLast((an) => an.id === Ans.id)?.label : Ans.label;
        Ans.ReactQuilldata = Ans.label;
        Ans.isCorrect = AnswersIsCorrectData.findLast((an) => an.id === Ans.id)?.isCorrect !== undefined ? AnswersIsCorrectData.findLast((an) => an.id === Ans.id)?.isCorrect : Ans.isCorrect;
      });
    });
  }, [list]);

  useEffect(() => {
    const Question = list.find((x: any) => x.idQuestion === Currquestion);

    if (Question) {
      // let sduree: string[] = TimeQuestData.findLast((x) => x.idQuestion === Currquestion)
      //   ?.durée.toString()
      //   .split(':');
      // let IntDuree = sduree?.length > 1 ? parseInt(sduree[0]) * 60 + parseInt(sduree[1]) : parseInt(sduree[1]);

      // console.log(IntDuree);

      Question.nameQuestion = NameQuestionString.findLast((x: any) => x.idQuestion === Currquestion)?.nameQuestion;
      Question.durée = TimeQuestData.findLast((x) => x.idQuestion === Currquestion)?.durée;
      Question.score = ScoreQuestionData.findLast((x) => x.idQuestion === Currquestion)?.score.toString();

      const Ans = Question.answers.find((a: any) => a.id === CurrAns);

      if (Ans) {
        Ans.label = AnswersData.findLast((an) => an.id === Ans.id)?.label;
        Ans.isCorrect = AnswersIsCorrectData.findLast((ai) => ai.id === Ans.id)?.isCorrect;
      }
    }
  }, [NameQuestionString, AnswersData, AnswersIsCorrectData, TimeQuestData, ScoreQuestionData]);

  const GetTimeString = (number: number) => {
    let res = parseInt((number / 60).toString()).toString() + ':' + (number % 60).toString();

    return res;
  };

  return (
    <div className="h-full w-full overflow-hidden p-3">
      <div className="flex items-center ltr:mr-4 rtl:ml-4">
        <button type="button" className="xl:hidden hover:text-primary block ltr:mr-3 rtl:ml-3" onClick={() => setshowSectionMenu(true)}>
          <IconMenu />
        </button>
      </div>
      <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 h-full grow">
        <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 overflow-auto">
          <div className="mt-10 w-full ml-1">
            {list.map((item: any, key: number) => (
              <div key={key} className="w-full flex gap-8">
                {item.idQuestion === Currquestion && (
                  <>
                    <div className="text-danger font-serif text-2xl font-bold ">{key + 1}</div>
                    <div className="w-full mr-20">
                      <div className="w-full ">
                        <input
                          type="text"
                          id={item.idQuestion}
                          value={NameQuestionString.findLast((x: any) => x.idQuestion === item.idQuestion)?.nameQuestion || ''}
                          placeholder="Saisir le titre de la question"
                          onChange={(e: any) => handleChange(e, item.idQuestion)}
                          className="border-solid w-full border-b-2 text-xl font-bold focus:outline-none pb-2 placeholder:text-xl placeholder:text-gray-300"
                        />
                      </div>
                      {item.answers.map((Ans: any, index: number) => (
                        <div key={index} className="p-3 flex flex-col gap-3 px-5 mt-5 bg-gray-100 rounded-[7px] ">
                          {Ans.idQuestion === Currquestion && (
                            <>
                              <div className="font-bold">Choix {index + 1}</div>

                              <ReactQuill
                                theme="snow"
                                id={Ans.id}
                                value={AnswersData.findLast((an) => an.id === Ans.id)?.ReactQuilldata || ''}
                                onChange={(e: any) => handleAnss(e, Ans.id)}
                                className="bg-white rounded-[10px] "
                              />

                              <div className="mb-1">
                                {Ans.type === 'radio' ? (
                                  <div className="flex items-center gap-3">
                                    <input
                                      type="radio"
                                      name="r1"
                                      className="w-4 h-4"
                                      value={AnswersIsCorrectData.findLast((ai) => ai.id === Ans.id)?.isCorrect}
                                      onChange={(e: any) => {
                                        handleAnssIsCorrect(e, Ans.id, item.idQuestion);
                                      }}
                                      id={`r1${index}`}
                                      defaultChecked={AnswersIsCorrectData.findLast((ai) => ai.id === Ans.id)?.isCorrect ? true : undefined}
                                    />
                                    <label className="mt-2" htmlFor={`r1${index}`}>
                                      C'est la bonne reponse
                                    </label>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-3">
                                    <input
                                      type="checkbox"
                                      className="w-4 h-4"
                                      name={`ch1${index}`}
                                      value={AnswersIsCorrectData.findLast((ai) => ai.id === Ans.id)?.isCorrect}
                                      onChange={(e: any) => {
                                        handleAnssIsCorrect(e, Ans.id, item.idQuestion);
                                      }}
                                      id={`ch1${index}`}
                                      checked={AnswersIsCorrectData.findLast((ai) => ai.id === Ans.id)?.isCorrect ? true : undefined}
                                    />
                                    <label className="mt-2" htmlFor={`ch1${index}`}>
                                      C'est la bonne reponse
                                    </label>
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
            <div className="ml-12">
              {Currquestion && (
                <div>
                  <div className="mt-5">
                    <button className="btn btn-outline-danger hover:shadow-xl" onClick={Answersupplémentaire}>
                      Choix supplémentaire
                    </button>
                  </div>
                  <div className="mt-10">
                    <span className="text-lg font-bold">Paramètres facultatifs</span>
                  </div>
                  <div className="flex flex-col gap-4 mt-5">
                    <div className="flex items-center justify-between border-solid border-[1px] p-5 bg-gray-50 overflow-auto">
                      <div className="flex items-center gap-5">
                        <div className="border-solid p-2 bg-orange-100 rounded-[10px]">
                          <RiTimerLine className="w-8 h-8 text-warning" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-lg font-bold">Limite de temps de question</span>
                          <p>Définit un compte à rebours pour cette question</p>
                        </div>
                      </div>
                      <div className="flex flex-col ">
                        {/* <input
                          type="time"
                          className="border-solid border-2"
                          value={`${TimeQuestData.findLast((t) => t.idQuestion === Currquestion)?.durée}:00`}
                          onChange={(e: any) => HandleTime(e, Currquestion)}
                        /> */}

                        <MaskedInput
                          id="staticMask1"
                          type="text"
                          placeholder="__:__"
                          className="form-input border-solid border-2 w-[110px] "
                          onChange={(e: any) => HandleTime(e, Currquestion)}
                          mask={[/[0-5]/, /[0-9]/, 'm', ':', /[0-5]/, /[0-9]/, 's']}
                          value={TimeQuestData.findLast((t) => t.idQuestion === Currquestion)?.durée}
                        />
                      </div>
                    </div>
                    <div className=" flex justify-between gap-3 border-solid border-[1px] p-5 bg-gray-50 overflow-auto">
                      <div className="flex items-center gap-5">
                        <div className="border-solid p-2 bg-blue-100 rounded-[10px]">
                          <HiOutlineClipboardDocumentList className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                          <span className="text-lg font-bold">Score de la question</span>
                          <p>Définir un score pour cette question</p>
                        </div>
                      </div>
                      <input
                        type="number"
                        className="w-[80px] border-solid border-2 form-input "
                        value={ScoreQuestionData.findLast((s) => s.idQuestion === Currquestion)?.score}
                        onChange={(e: any) => HandleScore(e, Currquestion)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  );
};
export default AnswerContainer;
