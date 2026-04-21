import { Field, Form, Formik } from 'formik';
import { useEffect, useState } from 'react';
import { fetchGetResponseDetailWithScoreByIdSession, fetchGetSessionAllByIdApp } from '../../../../Redux/actions';
import { useDispatch, useSelector } from 'react-redux';
import AnimateHeight from 'react-animate-height';
import Countdown, { zeroPad } from 'react-countdown';
import * as Yup from 'yup';

const EntretiensDetail = ({ recruitementProcessId }: any) => {
  const dispatch = useDispatch();
  const [activeSessionId, setactiveSessionId] = useState<string | null>(null);
  const [Sections, setSections] = useState<any>(null);
  const { sectionsdata, SessionsByProcessId } = useSelector((state: any) => ({
    sectionsdata: state.SessionReduce.sections,
    SessionsByProcessId: state.SessionReduce.SessionsByIdProcess,
  }));

  useEffect(() => {
    if (recruitementProcessId) {
      dispatch(fetchGetSessionAllByIdApp(recruitementProcessId));
    }
    console.log(recruitementProcessId);
    console.log(SessionsByProcessId);
  }, [recruitementProcessId]);

  useEffect(() => {
    if (sectionsdata) {
      setSections(sectionsdata);
    }
  }, [sectionsdata]);

  const toggleQuestion = (Session: any) => {
    setactiveSessionId(activeSessionId === Session.sessionId ? null : Session.sessionId);
    dispatch(fetchGetResponseDetailWithScoreByIdSession(Session.encryptedSessinId));
  };

  const GetResponse = (answers: any) => {
    let rep: string[] = [];
    answers.map((answer: any, index: any) => (answer.isCorrect === 1 || answer.isCorrect === true ? rep.push((index + 1).toString()) : ''));
    let res = '';
    if (rep.length === 1) {
      res = 'La réponse correcte est ( ' + rep[0] + ' )';
    } else if (rep.length >= 1) {
      res = 'les réponses correctes sont ( ' + rep.join(', ') + ' )';
      // rep.map((e, index) => (res = res + e + (index === rep.length ? '.' : index === rep.length - 1 ? ' et' : ' ,')));
    }

    return <span className="font-bold"> {res} </span>;
  };

  return (
    <div className="w-full  grid grid-cols-1 gap-3">
      {SessionsByProcessId && (
          <div className="flex items-center  mb-2">
            <h5 className="text-sm font-medium text-red-500">Sessions :</h5>
          </div>
        ) &&
        SessionsByProcessId.map((items: any, index: any) => (
          <div key={index} className="responsive border border-gray-200 rounded-md overflow-hidden">
            <button type="button" className="flex items-center justify-between w-full px-4 py-3 bg-gray-100  hover:bg-red-100 focus:outline-none" onClick={() => toggleQuestion(items.session)}>
              <span className="text-sm text-gray-500 ">
                La session du {items.session.createdAt} - Examen : {items.session.examn.titre} - Temps de réponse -
                <Countdown autoStart={false} date={Date.now() + items.timeReponse * 1000} renderer={renderer}></Countdown> /{' '}
                <Countdown autoStart={false} date={Date.now() + items.totalduree * 1000} renderer={renderer}></Countdown>
              </span>
              <span className="text-xs font-medium text-gray-500">
                <div className="text-base font-medium text-red-500 ">
                  Notes: {items.score} / {items.totalBarem}
                </div>
              </span>
            </button>
            {Sections && Sections.sessionId === items.session.sessionId && (
              <AnimateHeight duration={700} height={activeSessionId === Sections.sessionId ? 'auto' : 0}>
                {Sections.lSection.map((s: any, index: any) => (
                  <div key={index} className="p-4 bg-gray-50">
                    <div key={s.idSection} className="grid sm:grid-cols-1 w-full">
                      <div className="flex items-center justify-between w-1/3  sm:w-2/3 md:w-full ">
                        <div className="flex flex-col ">
                          <div>
                            <span className="text-base font-bold">{s.nameSection}</span>
                          </div>
                          <div>
                            <span className=" text-[0.6rem] font-semibold">{s.questions.length} QUESTIONS</span>
                          </div>
                        </div>
                      </div>

                      <div className="w-full px-10 p-3  grid grid-cols-1  ">
                        {s.questions.map((Ques: any, index: number) => (
                          <div key={Ques.idQuestion}>
                            <hr className="w-full h-1 my-2 bg-gray-200 border-0 rounded dark:bg-gray-700"></hr>
                            <div className="  grid grid-cols-1  gap-2">
                              <div className="flex justify-between">
                                <div className=" gap-1 flex flex-col ">
                                  <div>
                                    <span className="text-lg font-semibold">{Ques.nameQuestion}</span>
                                  </div>
                                  <div className="">
                                    {Ques.answers[0].type === 'radio' ? (
                                      <div className=" grid  grid-cols-2 md:grid-cols-4 gap-2">
                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-orange-200">CHOIX UNIQUE</span>
                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-orange-200">
                                          SCORE : SCORE : {Ques.score} / {Ques.barem}
                                        </span>
                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-orange-200">Temps de réponse : {Ques.timeReponse}</span>

                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-[#b8feaa]">{GetResponse(Ques.answers)}</span>
                                      </div>
                                    ) : (
                                      <div className="grid  grid-cols-2 md:grid-cols-4 gap-2 ">
                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-blue-200">CHOIX MULTIPLES</span>
                                        <span className="px-3 py-[0.1rem] text-[0.7rem]  font-semibold rounded-[5px] bg-blue-200">
                                          SCORE : {Ques.score} / {Ques.barem}
                                        </span>
                                        <span className="px-3 py-[0.1rem] text-[0.7rem]  font-semibold rounded-[5px] bg-blue-200">Temps de réponse : {Ques.timeReponse}</span>

                                        <span className="px-3 py-[0.1rem] text-[0.7rem] font-semibold rounded-[5px] bg-[#b8feaa]">{GetResponse(Ques.answers)}</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className={`grid  grid-cols-1`}>
                                <Formik initialValues={{}} validationSchema={Yup.object().shape({})} enableReinitialize={true} onSubmit={() => {}} on>
                                  {Ques.answers && (
                                    <Form className="grid  grid-cols-1 sm:grid-cols-2  items-center gap-3">
                                      {Ques.answers.map((field: any, index: any) => (
                                        <div key={field.id}>
                                          {field.type === 'radio' ? (
                                            //  Render radio buttons

                                            <div className="flex items-center ">
                                              <div>
                                                <span className="text-lg font-semibold">{index + 1 + '.  '}</span>
                                              </div>
                                              <Field
                                                readOnly={true}
                                                checked={field.value === 1 || field.value === 'true' ? true : false}
                                                type="radio"
                                                id={field.key}
                                                name={field.name}
                                                value={field.id.toString()}
                                                className="ml-2 form-radio"
                                              />
                                              <label htmlFor={field.key} className="text-white-dark m-0 cursor-pointer">
                                                {field.label}
                                              </label>
                                            </div>
                                          ) : (
                                            <div className="flex items-center ">
                                              <div>
                                                <span className="text-lg font-semibold">{index + 1 + '.  '}</span>
                                              </div>
                                              <Field
                                                id={field.key}
                                                checked={field.value === 1 || field.value === 'true' ? true : false}
                                                readOnly={true}
                                                name={field.name}
                                                type={field.type}
                                                className=" ml-2 form-checkbox"
                                              />
                                              <label htmlFor={field.key} className="text-white-dark  m-0 cursor-pointer">
                                                {field.label}
                                              </label>
                                            </div>
                                          )}
                                        </div>
                                      ))}
                                    </Form>
                                  )}
                                </Formik>
                              </div>
                            </div>
                            {index === s.questions.length - 1 && <hr className="w-full h-1 my-2 bg-gray-200 border-0 rounded dark:bg-gray-700"></hr>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </AnimateHeight>
            )}
          </div>
        ))}
    </div>
  );
};
const renderer = ({ minutes, seconds, completed }: any) => {
  return zeroPad(minutes) === '00' ? (
    <span>{zeroPad(seconds)}s</span>
  ) : (
    <span>
      {zeroPad(minutes)}m:{zeroPad(seconds)}s{' '}
    </span>
  );
};

export default EntretiensDetail;
