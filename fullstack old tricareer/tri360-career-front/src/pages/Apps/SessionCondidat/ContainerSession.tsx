import PerfectScrollbar from 'react-perfect-scrollbar';
import { IconMenu, IconMessage } from '@tabler/icons-react';
import { MdOutlineQuiz } from 'react-icons/md';
import { RxCountdownTimer } from 'react-icons/rx';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { CgFileDocument } from 'react-icons/cg';
import { Field, Form, Formik, FormikHelpers, FormikValues } from 'formik';
import { Transition, Dialog } from '@headlessui/react';
import { GrStatusGood } from 'react-icons/gr';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { useRedux } from '../../../hooks';
import { PostREPONSEVALUEAction, PostRESPONSEDETAILAction } from '../../../Redux/actions';

const ContainerSession = ({ setshowSectionMenu, ExamanSession, SessionInfo }: any) => {
  const { dispatch, appSelector } = useRedux();

  const [startExaman, setStartExaman] = useState<boolean>(false);
  const [showFinalPage, setshowFinalPage] = useState<boolean>(false);
  const [SectionModel, setSectionModel] = useState<any>(null);
  const [QuesSectionModel, setQuesSectionModel] = useState<any>(null);
  const [CurrentQuestion, setCurrentQuestion] = useState<number>(0);
  const [CurrentSection, setCurrentSection] = useState<number>(0);
  const [nbQuestion, setnbQuestion] = useState<number>(0);

  const totalQuestion = useMemo(() => {
    return (ExamanSession || []).reduce((acc: number, item: any) => acc + (item?.questions?.length || 0), 0);
  }, [ExamanSession]);

  useEffect(() => {
    setnbQuestion(totalQuestion);
  }, [ExamanSession]);

  const handlestartExaman = () => {
    setStartExaman(true);
  };

  const submitQuestion = (values: any) => {
    const data = ResponseValue.filter((item: any) => item.idQuestion === ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.idQuestion).map((item: any) => ({
      idAnswers: item.id,
      Value: '',
    }));

    if (ExamanSession[CurrentSection]?.questions?.length - 1 === CurrentQuestion) {
      if (ExamanSession.length - 1 === CurrentSection) {
        setshowModel(true);
      } else {
        setCurrentSection((prev) => prev + 1);
        setCurrentQuestion(0);
      }
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
    const ResponseValueObj = {
      responseValuedata: {
        idQuestion: ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.idQuestion,
        applicationId: SessionInfo.applicationId,
        timeReponse: 0,
      },
      responseDetaildata: data ? data : [],
    };

    dispatch(PostREPONSEVALUEAction(ResponseValueObj));
  };

  const [ResponseValue, setResponseValue] = useState<any[]>([]);

  const handleResponse = (data: any) => {
    setResponseValue((prev) => {
      if (data.type === 'radio') {
        const existingIndex = prev.findIndex((r) => r.idQuestion === data.idQuestion);
        if (existingIndex !== -1) {
          const updatedResponses = [...prev];
          updatedResponses[existingIndex] = data;
          return updatedResponses;
        } else {
          return [...prev, data];
        }
      } else {
        const exists = prev.some((r) => r === data);
        if (exists) {
          return prev.filter((r) => r !== data);
        } else {
          return [...prev, data];
        }
      }
    });
  };
  const [showModel, setshowModel] = useState<boolean>(false);

  const handleSectionModel = (data: any) => {
    if (SectionModel === data) {
      setSectionModel(null);
    } else {
      setSectionModel(data);
    }
  };
  const handleQuesSectionModel = (data: any) => {
    if (QuesSectionModel === data) {
      setQuesSectionModel(null);
    } else {
      setQuesSectionModel(data);
    }
  };
  const [Score, setScore] = useState<number>(0);

  const CalculateScore = () => {
    (ExamanSession || []).map((section: any) => {
      section?.questions.map((qs: any) => {
        qs?.answers?.map((ans: any) => {
          if (ans.isCorrect === true || ans.isCorrect === 1) {
            const res = ResponseValue.some((r) => r === ans);
            if (res) {
              if (ans.type === 'checkbox') {
                const correctans = qs.answers.filter((c: any) => c.isCorrect === true || c.isCorrect === 1);

                setScore((prev) => prev + parseInt(qs.score) / correctans.length);
              } else {
                setScore((prev) => prev + parseInt(qs.score));
              }
            }
          }
        });
      });
    });
  };
  const hanldeCloseModel = () => {
    CalculateScore();
    setshowFinalPage(true);
    setStartExaman(false);
    setshowModel(false);
  };
  return (
    <div className="h-full w-full overflow-hidden">
      <div className="flex items-center ltr:mr-4 rtl:ml-4">
        <button type="button" className="xl:hidden hover:text-primary block ltr:mr-3 rtl:ml-3" onClick={() => setshowSectionMenu(true)}>
          <IconMenu />
        </button>
      </div>
      <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 h-full grow">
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
          <div className={`py-8 mx-[8rem] ${startExaman && 'mx-[5rem]'} flex items-center justify-center flex-col w-full`}>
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
                            <div className="text-[0.6rem] font-bold text-gray-400">SCORE</div>
                            <div className="text-base font-bold">{ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.score}</div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6">
                        <div className="">
                          <span className="text-2xl font-bold">{ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}</span>
                        </div>
                        <div className="mt-6">
                          <Formik initialValues={{}} onSubmit={submitQuestion}>
                            {({ setFieldValue }) => (
                              <Form>
                                {ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.answers.map((ans: any, index: number) => (
                                  <div className="w-full mt-5" key={index}>
                                    <div className="flex items-center gap-2 text-lg">
                                      <div>
                                        {ans.type === 'radio' ? (
                                          <input
                                            type={ans.type}
                                            id={`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}${index}`}
                                            name={`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}`}
                                            onChange={(e: any) => {
                                              setFieldValue(`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}`, e.target.checked);
                                              handleResponse(ans);
                                            }}
                                          />
                                        ) : (
                                          <Field
                                            type={ans.type}
                                            id={`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}${index}`}
                                            name={`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}${index}`}
                                            onChange={(e: any) => {
                                              setFieldValue(`${ExamanSession[CurrentSection]?.questions[CurrentQuestion]?.nameQuestion}${index}`, e.target.checked);
                                              handleResponse(ans);
                                            }}
                                          />
                                        )}
                                      </div>
                                      <div>
                                        <span>{ans.label}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                                <div className="mt-10 w-full flex justify-center">
                                  <button className="btn btn-danger" type="submit">
                                    {ExamanSession.length - 1 !== CurrentSection ? 'Envoyer' : 'Examiner et compléter'}
                                  </button>
                                </div>
                              </Form>
                            )}
                          </Formik>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-center w-full ">
                      <div className="flex flex-col justify-center gap-3">
                        {showFinalPage ? (
                          <>
                            <div className="flex justify-center">
                              <span className="text-2xl font-black ">Résultat</span>
                            </div>
                            <div className="flex justify-center self-center bg-green-100 rounded-[5px] p-3  w-1/2">
                              <GrStatusGood className="w-10 h-10" color="green" />
                            </div>
                            <div className="flex flex-col justify-center gap-3">
                              <div className="">
                                <span className="text-2xl font-black text-green-300">Quiz terminé.</span>
                              </div>
                              <div className="self-center">
                                <span className="font-bold text-base">Votre score: {parseFloat(Score.toFixed(1))}</span>
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex justify-center">
                              <MdOutlineQuiz className="w-10 h-10" color="#d9534f" />
                            </div>
                            <div className="">
                              <span className="text-base font-extrabold">À propos de ce quiz</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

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
                        <div className="flex-col flex gap-5">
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

      <Transition appear show={showModel} as={Fragment}>
        <Dialog as="div" open={showModel} onClose={() => {}} className="relative z-50">
          <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-[black]/60" />
          </Transition.Child>
          <div className="fixed inset-0 z-[999] overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4">
              <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-5xl text-black dark:text-white-dark px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                <div className="flex items-center space-x-5">
                  <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                  <div className="flex items-center justify-between w-full">
                    <div className="flex flex-col">
                      <h2 className="text-xl font-semibold text-gray-700">Créer Section</h2>
                      <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour Créer Section.</p>
                    </div>
                    <div className="">
                      <button className="btn btn-danger text-md" onClick={hanldeCloseModel}>
                        Compléter le questionnaire
                      </button>
                    </div>
                  </div>
                </div>

                <div className=" space-y-4  mt-4 border-t">
                  <div className="mt-3 border-2 border-[1px] rounded-t-[5px]">
                    <div className="w-full bg-gray-300 flex  justify-between p-3 px-10 rounded-t-[5px]">
                      <div className="self-start">Sections</div>
                    </div>
                    {(ExamanSession || []).map((item: any) => (
                      <>
                        <div className="border-t-[1px] p-3 px-10" onClick={() => handleSectionModel(item.idSection)}>
                          {item.nameSection}
                        </div>
                        <div className={`${item.idSection === SectionModel ? 'block' : 'hidden'} mb-3 w-full flex justify-end`}>
                          <div className="flex flex-col border-[1px] rounded-t-[5px] w-3/4">
                            <div className="w-full bg-gray-300  p-3 px-10 rounded-t-[5px]">
                              <div className="">Questions</div>
                            </div>
                            {item.questions.map((qs: any) => (
                              <>
                                <div className="border-t-[1px] p-3 px-10" onClick={() => handleQuesSectionModel(qs.idQuestion)}>
                                  {qs.nameQuestion}
                                </div>
                                <div className={`${qs.idQuestion === QuesSectionModel ? 'block' : 'hidden'} w-full mb-3 flex justify-end`}>
                                  <div className="flex flex-col  w-4/5">
                                    <div className="w-full bg-gray-300  p-3 px-10 rounded-t-[5px]">
                                      <div className="">Answers</div>
                                    </div>
                                    {qs.answers.map((ans: any) => (
                                      <div>
                                        <div className="border-[1px] p-3 px-5 flex justify-between">
                                          <div className="">{ans.label}</div>
                                          {ResponseValue.find((r) => r === ans) && <div className="rounded-full border-[1px] px-4 py-1 text-[0.7rem]">sélectionné</div>}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </>
                            ))}
                          </div>
                        </div>
                      </>
                    ))}
                  </div>
                </div>
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};
export default ContainerSession;
