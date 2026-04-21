import PerfectScrollbar from 'react-perfect-scrollbar';
import { IconMenu } from '@tabler/icons-react';
import { MdOutlineQuiz } from 'react-icons/md';
import { RxCountdownTimer } from 'react-icons/rx';
import { useEffect, useMemo, useState } from 'react';
import { CgFileDocument } from 'react-icons/cg';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { useRedux } from '../../../hooks';
import { PostREPONSEVALUEAction, PostRESPONSEDETAILAction, PutSession } from '../../../Redux/actions';
import FormDynamicPopup from '../../../components/Form/FormDynamicPopup';

import { ReponseDetail, ReponseValue, ResponseValueDto } from '../../../helpers';

import Countdown from 'react-countdown';
import { zeroPad } from 'react-countdown';

type ContainerSession = {
  setshowSectionMenu?: any;
  ExamanSession?: any;
  SessionInfo: any;
  onChange: (value: any) => void;
};

const ContainerSession = ({ setshowSectionMenu, ExamanSession, SessionInfo, onChange }: ContainerSession) => {
  const { dispatch, appSelector } = useRedux();

  const [startExaman, setStartExaman] = useState<boolean>(false);
  const [showFinalPage, setshowFinalPage] = useState<boolean>(false);
  const [CurrentQuestion, setCurrentQuestion] = useState<number>(0);
  const [CurrentSection, setCurrentSection] = useState<number>(0);
  const [nbQuestion, setnbQuestion] = useState<number>(0);
  const [nbQuestionPosted, setnbQuestionPosted] = useState<number>(0);
  const [counter, setcounter] = useState<any>(null);
  const [ResponseTime, setResponseTime] = useState<number>(0);
  const [valueChange, setValueChange] = useState<any[]>([]);

  const totalQuestion = useMemo(() => {
    return (ExamanSession || []).reduce((acc: number, item: any) => acc + (item?.questions?.length || 0), 0);
  }, [ExamanSession]);
  useEffect(() => {
    setnbQuestion(totalQuestion);
  }, [ExamanSession]);
  useEffect(() => {
    if (!startExaman) return;
    window.addEventListener('beforeunload', alertUser);
    window.addEventListener('unload', handleTabClosing);
    return () => {
      window.removeEventListener('beforeunload', alertUser);
      window.removeEventListener('unload', handleTabClosing);
    };
  }, [startExaman]);

  const handleTabClosing = () => {
    SessionInfo.sessionState = true;
    dispatch(PutSession(SessionInfo));
  };

  useEffect(() => {
    if (showFinalPage === true) {
      onChange(showFinalPage);
    }
  }, [showFinalPage]);

  const alertUser = (event: any) => {
    event.preventDefault();
    event.returnValue = '';
  };

  const handlestartExaman = () => {
    setStartExaman(true);

    setcounter(calculTimeFromString(ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.durée) * 1000);
  };

  const submitQuestion = (values: any) => {
    onPostReponse(valueChange);
  };

  const onTick = (data: any) => {
    let dataSeconde = data.seconds;
    if (dataSeconde === 1 && nbQuestionPosted < nbQuestion) {
      onPostReponse(valueChange);
    } else if (dataSeconde > 1) {
      setcounter((prev: number) => prev - 1000);
      let calc = 2 + calculTimeFromString(ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.durée) - dataSeconde;
      setResponseTime(calc);
    }
  };

  const onPostReponse = (values?: any) => {
    if (ExamanSession[CurrentSection]?.questions?.length - 1 === CurrentQuestion) {
      if (ExamanSession.length - 1 === CurrentSection) {
        // setshowModel(true);
        hanldeCloseModel();
      } else {
        setCurrentSection((prev) => prev + 1);
        setCurrentQuestion(0);
      }
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }

    let postResponseValue: ReponseValue = {
      idQuestion: ExamanSession[CurrentSection]?.questions[CurrentQuestion].idQuestion,
      timeReponse: ResponseTime,
      applicationId: undefined,
      answered: true,
      idSession: SessionInfo.sessionId,
    };
    let PostReponseDetail: ReponseDetail[] = [];

    if (values) {
      values.forEach((value: any) => {
        let newRespondeDetail: ReponseDetail = {
          idAnswers: 0,
          value: '',
        };
        if (value['type'] === 'checkbox') {
          newRespondeDetail = {
            idAnswers: value['id'],
            value: value['checked'],
          };
        }
        if (value['type'] === 'radio') {
          newRespondeDetail = {
            idAnswers: value['id'],
            value: value['checked'],
          };
        }
        PostReponseDetail = [...PostReponseDetail, newRespondeDetail];
      });
    }
    let postData: ResponseValueDto = {
      responseValuedata: postResponseValue,
      responseDetaildata: PostReponseDetail,
    };

    dispatch(PostREPONSEVALUEAction(postData));
    setnbQuestionPosted((prev) => prev + 1);
    setcounter(2);
    setValueChange([]);
  };

  useEffect(() => {
    if (ExamanSession) {
      setcounter(calculTimeFromString(ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.durée) * 1000);
    }
  }, [CurrentQuestion]);

  const hanldeCloseModel = () => {
    SessionInfo.sessionState = true;
    dispatch(PutSession(SessionInfo));
    setshowFinalPage(true);
    setStartExaman(false);
  };
  const handleOnChange = (data: any) => {
    if (data.type === 'radio') {
      setValueChange([data]);
    }
    if (data.type === 'checkbox') {
      setValueChange([...valueChange, data]);
    }
  };

  const calculTimeFromString = (timeString: string): number => {
    let sDuration = timeString.replace('m', '').replace('s', '');
    let lsd: string[] = sDuration.split(':');
    let tot: number = 0;
    if (lsd.length > 1) {
      tot = parseInt(lsd[0]) * 60 + parseInt(lsd[1]);
    } else if (lsd.length === 1) {
      tot = parseInt(lsd[1]);
    }
    return tot;
  };

  return (
    <div className="h-full w-full overflow-hidden  ">
      <div className="flex items-center ltr:mr-4 rtl:ml-4">
        <button type="button" className="xl:hidden hover:text-primary block ltr:mr-3 rtl:ml-3" onClick={() => setshowSectionMenu(true)}>
          <IconMenu />
        </button>
      </div>
      <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 h-full grow ">
        <div className="flex items-center justify-center h-full relative p-4">
          {startExaman && (
            <div className="absolute top-0 border-2 p-3 w-full mx-0 py-5 ">
              <div className="ml-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="">
                    <IoDocumentTextOutline className="w-7 h-7" />
                  </div>
                  <div className="text-base font-bold">{ExamanSession[CurrentSection]?.nameSection}</div>
                </div>
              </div>
            </div>
          )}
          <div className={`py-8 mx-[8rem]  max-w-[50rem] ${startExaman && 'mx-[5rem]'} flex items-center justify-center flex-col w-full`}>
            <div className={`w-full  mb-8 h-[calc(100vh_-_320px)] ${startExaman && 'h-[calc(100vh_-_280px)]'} min-h-[120px]  dark:text-black`}>
              <div className="flex flex-col gap-7 w-full h-full mt-1">
                {startExaman ? (
                  <>
                    <div className="w-ful h-full">
                      <div className="flex items-center justify-between pb-3 border-dashed border-b-[0.12rem]">
                        <div className="flex flex-col">
                          <div className="text-[0.6rem] font-bold text-gray-400">QUESTION</div>
                          <div className="text-[#e95f2b] text-xl font-bold font-serif	">
                            {CurrentQuestion + 1}/{ExamanSession[CurrentSection]?.questions.length}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="text-blue">
                            <CgFileDocument className="w-6 h-6 " color="#59a7cc" />
                          </div>
                          <div className="flex flex-col items-center">
                            <div className="text-[0.6rem] font-bold text-gray-400">Timer</div>
                            {/* <div className="text-base font-bold">{ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.score}</div> */}
                            {/* {counter && <CountDownQuestion onchangeTime={onChangetime} timeQuestion={counter} />} */}

                            {<Countdown date={Date.now() + counter + 2000} onTick={onTick} renderer={renderer}></Countdown>}
                          </div>
                        </div>
                      </div>
                      <div className="mt-6">
                        <span className="text-2xl font-bold">{ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}</span>
                      </div>
                      <div className="mt-6">
                        <FormDynamicPopup
                          onSubmit={submitQuestion}
                          onChange={handleOnChange}
                          fields={ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.answers}
                          key={ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.idQuestion}
                        ></FormDynamicPopup>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex w-full ">
                      <div className=" flex border-[5px] w-1/2 max-w-1/2 min-w-1/2 border-gray-100 p-20 py-3 gap-2 items-center">
                        <div className="bg-red-100 rounded-[5px] p-3">
                          <MdOutlineQuiz className="w-7 h-7" color="#d9534f" />
                        </div>
                        <div className="flex flex-col">
                          <div className="font-bold">{nbQuestion}</div>
                          <div className="">
                            <span className="text-[0.7rem]">Nombre total de questions</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center border-[5px] w-1/2 max-w-1/2 min-w-1/2 border-gray-100 border-l-0  p-20 py-3 gap-3">
                        <div className="bg-orange-100 rounded-[5px] p-3">
                          <RxCountdownTimer className="w-7 h-7" color="orange" />
                        </div>
                        <div className="flex flex-col gap-0">
                          <div className=" font-bold">Illimité</div>
                          <div className="">
                            <span className="text-[0.7rem]">Tentatives</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {!showFinalPage && (
                      <div className="flex justify-center  w-full">
                        <div className="flex-col flex gap-5 ">
                          <div className="">
                            <p>Remarque : Vous pouvez ignorer ce quiz et continuer avec le cours.</p>
                          </div>
                          <button className="btn btn-danger mx-20" onClick={handlestartExaman}>
                            {' '}
                            Commencer le test
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  );
};
export default ContainerSession;

const Completionist = () => <span className="text-base font-bold text-[#e95f2b] ">You are good to go!</span>;

// Renderer callback with condition
const renderer = ({ minutes, seconds, completed }: any) => {
  if (completed) {
    // Render a completed state
    return <span>00</span>;
  } else {
    // Render a countdown
    return zeroPad(minutes) === '00' ? (
      <span className="text-base font-bold text-[#e95f2b] ">{zeroPad(seconds - 2)}s</span>
    ) : (
      <span className="text-base font-bold text-[#e95f2b] ">
        {zeroPad(minutes)}m:{zeroPad(seconds - 2)}s
      </span>
    );
  }
};
