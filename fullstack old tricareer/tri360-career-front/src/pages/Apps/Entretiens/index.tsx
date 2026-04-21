import { Navigate, useParams } from 'react-router-dom';
import Header from '../../../components/Layouts/Header';
import { Children, Fragment, useEffect, useRef, useState } from 'react';
import { deleteComment, DisplayCVACTION, fetchApplicationByid, fetchCommentByRecruitmentProcessId, postComment } from '../../../Redux/actions';
import { useRedux } from '../../../hooks';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { Transition, Dialog } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import axios from 'axios';
import { MdVerticalAlignTop } from 'react-icons/md';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { IconClockRecord, IconPlayerPause, IconPlayerPauseFilled, IconPlayerPlay, IconPlayerStop, IconSTurnDown, IconUserDown, IconUserStar, IconUserUp } from '@tabler/icons-react';
import IconTxtFile from '../../../components/Icon/IconTxtFile';
import EntretiensDetail from '../DetailApplication/component/EntretiensDetail';
import { Comment, RecruitementProcesse } from '../../../helpers';
import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';
import { SuccessMsg } from '../../../helpers/model/enum/crud.enum';
import IconTrashLines from '../../../components/Icon/IconTrashLines';
import IconPlayCircle from '../../../components/Icon/IconPlayCircle';

const Index = () => {
  const { id, RecId } = useParams();
  const [pdfUrl, setPdfUrl] = useState(null);
  const { dispatch, appSelector } = useRedux();
  const { Application, CommentsByRecruitmentProcessId, msg, retourData } = appSelector((state: any) => ({
    Application: state.ApplicationCReduce,
    CommentsByRecruitmentProcessId: state.CommentReducer.CommentsByRecruitmentProcessId,
    msg: state.CommentReducer.msg,
    retourData: state.CommentReducer.retourData,
  }));

  useEffect(() => {
    if (id) {
      dispatch(fetchApplicationByid(parseInt(id)));
      GetAllCommentByRecruitmentProcessId();
      // dispatch(resetcvurl());
      setIsRunning(false);
    }
  }, [id]);

  //
  const [application, setApplication] = useState<any | null>(null);
  const [contactList, setContactList] = useState<any[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [remarque, setremarque] = useState<Comment[]>([]);
  const [addContactModal, setAddContactModal] = useState<any>(false);
  const [Text, setText] = useState<string | null>(null);
  const evaluationLabels = ['Mauvais', 'Moyen', 'Bon', 'Très bon', 'Excellent'];
  const [comment, setComment] = useState('');
  const [RedirecttoEntretient, setRedirecttoEntretient] = useState<boolean>(false);
  const messagesEndRef = useRef<any>(null);

  useEffect(() => {
    if (!isRunning) return;
    window.addEventListener('beforeunload', alertUser);
    window.addEventListener('unload', handleTabClosing);
    return () => {
      window.removeEventListener('beforeunload', alertUser);
      window.removeEventListener('unload', handleTabClosing);
    };
  }, [isRunning]);

  const handleTabClosing = () => {
    console.log('save');
  };

  const alertUser = (event: any) => {
    event.preventDefault();
    event.returnValue = "la session  n'est pas enr";
  };

  const GetAllCommentByRecruitmentProcessId = () => {
    dispatch(fetchCommentByRecruitmentProcessId(parseInt(RecId!)));
  };

  useEffect(() => {
    if (CommentsByRecruitmentProcessId.length > 0) {
      setremarque(CommentsByRecruitmentProcessId);
    }
  }, [CommentsByRecruitmentProcessId]);

  const [interviewFeedback, setInterviewFeedback] = useState({
    stars: 0,
    isGoodChoice: '',
    comment: '',
  });
  const rejectCandidate = async () => {
    try {
      const responseComment = await axios.post('http://localhost:5143/api/Comment', {
        RecruitementProcessId: RecId,
        Text: comment,
        Evaluation: Text,
      });

      const responseUpdate = await axios.put(`http://localhost:5143/api/RecruitementProcess/UpdateStatus`, {
        recId: RecId,
        status: 4,
        final: false,
      });
      setRedirecttoEntretient(true);
    } catch (error) {
      console.error('Error rejecting candidate:', error);
    }
  };

  const acceptCandidate = async () => {
    try {
      const responseComment = await axios.post('http://localhost:5143/api/Comment', {
        RecruitementProcessId: RecId,
        Text: comment,
        Evaluation: Text,
      });

      const responseUpdate = await axios.put(`http://localhost:5143/api/RecruitementProcess/UpdateStatus`, {
        recId: RecId,
        status: 3,
        final: false,
      });
      setRedirecttoEntretient(true);
    } catch (error) {
      console.error('Error accepting candidate:', error);
    }
  };
  const emobucherCandidate = async () => {
    try {
      const responseComment = await axios.post('http://localhost:5143/api/Comment', {
        RecruitementProcessId: RecId,
        Text: comment,
        Evaluation: Text,
      });

      const responseUpdate = await axios.put(`http://localhost:5143/api/RecruitementProcess/UpdateStatus`, {
        recId: RecId,
        status: 3,
        final: true,
      });
      setRedirecttoEntretient(true);
    } catch (error) {
      console.error('Error accepting candidate:', error);
    }
  };

  const handleStarClick = (stars: number): void => {
    setInterviewFeedback({ ...interviewFeedback, stars });
    setText(evaluationLabels[stars - 1]);
  };

  useEffect(() => {
    let interval: any = null;

    if (isRunning === true) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);
  const CommencerEntretien = () => {
    setIsRunning(true);
  };
  const PauseEntretien = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    setAddContactModal(true);
    setIsRunning(false);
  };

  useEffect(() => {
    setApplication(Application.Applicationbyid);
    setContactList(Application.Applicationbyid?.recruitementProcesses);
  }, [Application]);

  const handleCommentChange = (event: React.ChangeEvent<HTMLTextAreaElement>): void => {
    setComment(event.target.value);
  };

  useEffect(() => {
    if (application) {
      dispatch(DisplayCVACTION(application.cvPath));
    }
  }, [application]);

  useEffect(() => {
    setPdfUrl(Application.cvUrl);
  }, [Application.cvUrl]);
  const SubmitComment = (values: any, { setSubmitting, resetForm }: FormikHelpers<any>) => {
    // setremarque((prev: any) => [...prev, values.comments]);
    let comment: Comment = {
      recruitementProcessId: parseInt(RecId!),
      text: values.comments,
    };

    if (values.comments.length > 0) {
      dispatch(postComment(comment));
    }
    setSubmitting(false);
    resetForm();
  };

  const DeleteCommentaire = (id: number) => {
    dispatch(deleteComment(id));
  };

  useEffect(() => {
    if (retourData === true && msg.length > 0) {
      if (msg === SuccessMsg.POST_MSG || msg === SuccessMsg.PUT_MSG || msg === SuccessMsg.DELETE_MSG) {
        ShowSweetAlert('success', msg);
      }
      GetAllCommentByRecruitmentProcessId();
      scrollToBottom();
    }
  }, [msg]);

  const scrollToBottom = () => {
    messagesEndRef && messagesEndRef.current!.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {RedirecttoEntretient && <Navigate to={'/entretiens'} />}

      {/* manage entretiens {id} */}
      {/* <Header ModeEntretien={true} /> */}
      <div>
        <div className="w-5/6 m-auto block mt-5">
          <div className="mb-4 flex items-center sm:flex-row flex-col sm:justify-between justify-center">
            <div className="flex justify-between flex-wrap gap-4 px-4">
              <div className="flex items-center space-x-5">
                <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                <div className="flex flex-col">
                  <h2 className="text-xl font-semibold capitalize text-gray-700">
                    {(contactList || []).map((item: any, i: any) => (
                      <span key={i}>{item.recruitementProcessId === parseInt(RecId!) && item.idPositionNavigation?.namePosition}</span>
                    ))}
                  </h2>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-2">
              <h1 className="text-3xl ">
                <IconClockRecord />
              </h1>
              <div className="text-2xl font-semibold">{seconds}s</div>
            </div>
            <div className="flex items-center mt-2 flex-wrap sm:justify-start justify-center gap-1">
              <button
                className={` 
                 flex items-center p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60'
                  `}
                onClick={() => PauseEntretien()}
              >
                <IconPlayerStop />
              </button>
              <button
                className={` 
                 flex items-center p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60'
                  `}
                onClick={() => PauseEntretien()}
              >
                <IconPlayerPause />
              </button>
              <button
                className={` 
                 flex items-center p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60'
                  `}
                onClick={() => CommencerEntretien()}
              >
                <IconPlayCircle />
              </button>
            </div>
          </div>
          <div>
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-5  ">
                <div className="panel lg:col-span-7 rounded-lg overflow-hidden shadow-lg bg-white border border-gray-200">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="text-sm font-medium text-red-500">Informations de base</h5>
                    </div>
                    <hr className="mb-1" />
                    <div className="flex items-center gap-20">
                      <div className="col-span-1">
                        <div className="text-sm font-semibold text-gray-600">Application Name :</div>
                        <div className="text-l font-medium text-gray-800">{application?.nameApplication}</div>
                      </div>
                      <div className="col-span-1">
                        <div className="text-sm font-semibold text-gray-600">Job Posting :</div>
                        <div className="text-l font-medium text-gray-800">{application?.jobPosting?.positionTitle}</div>
                      </div>
                      <div className="col-span-1">
                        <div className="text-sm font-semibold text-gray-600">Application Date:</div>
                        <div className="text-l font-medium text-gray-800">{formatDateTime(application?.applicationDate)}</div>
                      </div>
                      <div className="col-span-1">
                        <div className="text-sm font-semibold text-gray-600">Email :</div>
                        <div>email@gmail.com</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-5 grid xl:grid-cols-2 grid-cols-1 gap-6">
              <div className="panel">{pdfUrl ? <embed src={pdfUrl} type="application/pdf" width="100%" height="600px" /> : <p>Loading PDF...</p>}</div>
              <div className="panel">
                <div className="mb-5">
                  <p className="text-white-dark font-bold mb-5 text-base">TimeLine</p>

                  {(contactList || []).map((contact: any, i: number) => (
                    <div className="sm:flex" key={i}>
                      <div className="relative mx-auto mb-2 sm:mb-0 ltr:sm:mr-8 rtl:sm:ml-8 z-[2] before:absolute before:top-12 before:left-1/2 before:-bottom-[15px] before:-translate-x-1/2 before:border-l-2 before:border-[#ebedf2] before:w-0 before:h-auto before:-z-[1] dark:before:border-[#191e3a] before:hidden sm:before:block">
                        <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-primary text-xl font-bold text-center ltr:sm:text-left rtl:sm:text-right capitalize">{contact.idPositionNavigation?.namePosition}</h4>
                        <div className="mt-2 sm:mt-2 mb-2">
                          <IconTxtFile className="w-5 h-5 text-white-dark ltr:mr-2.5 rtl:ml-2.5 inline-block align-text-bottom" />
                          <h6 className="inline-block font-bold mb-2 text-lg">avec {contact.user?.name}</h6>
                          <p className="text-center ltr:sm:text-left rtl:sm:text-right">{formatDateTime(contact.datePlanification)} </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {(contactList || []).map(
              (item: RecruitementProcesse, i: any) =>
                item.recruitementProcessId === parseInt(RecId!) &&
                item.idPositionNavigation?.id === 9 && (
                  <div key={i} className="panel mt-5 ">
                    <EntretiensDetail recruitementProcessId={RecId}></EntretiensDetail>
                  </div>
                )
            )}

            <div className="panel mt-5 mb-20">
              <h5 className="text-sm font-medium text-red-500 mb-5">Commentaires :</h5>
              {remarque.map((comment: Comment) => (
                <div key={comment.id} className={`flex hover:bg-red-100 w-full  shadow bg-gray-100  dark:bg-white-dark/20 px-2 rounded-md mb-2  cursor-pointer group  `}>
                  <div className=" flex gap-[10px] items-center   justify-between w-full min-h-[50px] relative">
                    <div className="flex">{comment.text}</div>

                    <button
                      className="p-1 hidden group-hover:block  rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-danger-light/20  absolute dark:hover:bg-dark/60   right-0"
                      onClick={() => {
                        DeleteCommentaire(comment.id!);
                      }}
                    >
                      <IconTrashLines />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div ref={messagesEndRef} />
        <div className="bg-gray-800 bg-opacity-40 p-2 fixed w-full bottom-0 z-10">
          <Formik initialValues={{ comments: '' }} onSubmit={SubmitComment}>
            <Form>
              <div className="w-5/6 block m-auto">
                <div className="flex justify-between items-center">
                  <div className="form-input flex w-1/2 p-0 items-center ">
                    <Field type="text" className="form-input w-full " name="comments" id="comments" placeholder="Commentaire" />
                    <button type="submit" className="absolute right-1/2 mr-2">
                      <MdVerticalAlignTop className="w-5 h-5 " />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 justify-end ">
                    <button className="btn btn-primary h-8 " type="button" onClick={handleStop} disabled={!isRunning}>
                      Soumettre évaluation
                    </button>
                  </div>
                </div>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
      <Transition appear show={addContactModal} as={Fragment}>
        <Dialog as="div" open={addContactModal} onClose={() => setAddContactModal(false)}>
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4 text-center">
              <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
              <span className="inline-block h-screen align-middle" aria-hidden="true">
                &#8203;
              </span>
              <div className="inline-block w-full max-w-5xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg">
                <div className="flex items-center space-x-5">
                  <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
                  <div className="flex flex-col">
                    <h2 className="text-xl font-semibold text-gray-700 capitalize">Évaluation</h2>
                    <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour évaluer le candidat.</p>
                  </div>
                </div>

                <div className="p-5">
                  <form>
                    <div className="flex-1 p-4">
                      {/* Formulaire de feedback  */}

                      <div className="mb-6">
                        <p className="text-lg">Évaluation :</p>
                        {/* Étoiles de notation  */}
                        <div className="text-3xl">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star} className={`cursor-pointer ${star <= interviewFeedback.stars ? 'text-red-500' : 'text-gray-300'}`} onClick={() => handleStarClick(star)}>
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-center items-center h-full">
                        <div className="text-lg">{Text}</div>
                      </div>

                      <div className="mb-6">
                        {/* Commentaire  */}
                        <label className="block mb-2">
                          Commentaire :
                          <textarea className="form-textarea form-textarea-lg w-full h-24 border border-gray-300 rounded-md p-2" value={comment} onChange={handleCommentChange} />
                        </label>
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end space-x-2">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                        <button type="button" className="btn btn-outline-red-500 hover:bg-red-500 text-red-500 hover:text-white" onClick={() => setAddContactModal(false)}>
                          <IconX className="h-5 w-5 inline-block mr-2" /> Annuler
                        </button>
                        <button type="button" className="btn bg-outline-danger hover:bg-danger text-danger hover:text-white" onClick={rejectCandidate}>
                          <IconUserDown className="h-5 w-5 inline-block mr-2" /> Refuser
                        </button>
                        <button type="button" className="btn bg-outline-info hover:bg-info text-info hover:text-white" onClick={acceptCandidate}>
                          <IconUserUp className="h-5 w-5 inline-block mr-2" /> Accepter
                        </button>
                        <button type="button" className="btn bg-outline-success hover:bg-success text-success hover:text-white" onClick={emobucherCandidate}>
                          <IconUserStar className="h-5 w-5 inline-block mr-2" /> Emobucher
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};
export default Index;
