import { Navigate, useParams } from 'react-router-dom';
import Header from '../../../components/Layouts/Header';
import { Fragment, useEffect, useRef, useState } from 'react';
import { deleteComment, DisplayCVACTION, fetchApplicationByid, fetchCommentByRecruitmentProcessId, postComment } from '../../../Redux/actions';
import { useRedux } from '../../../hooks';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { Transition, Dialog } from '@headlessui/react';
import IconX from '../../../components/Icon/IconX';
import axios from 'axios';
import { MdVerticalAlignTop } from 'react-icons/md';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { IconClockRecord, IconPlayerPause, IconPlayerPlay, IconUserDown, IconUserStar, IconUserUp } from '@tabler/icons-react';
import IconTxtFile from '../../../components/Icon/IconTxtFile';
import EntretiensDetail from '../DetailApplication/component/EntretiensDetail';
import { Comment, RecruitementProcesse } from '../../../helpers';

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
      setIsRunning(true);
    }
  }, [id]);

  //
  const [application, setApplication] = useState<any | null>(null);
  const [contactList, setContactList] = useState<any[]>([]);

  const [isRunning, setIsRunning] = useState(false);
  const [remarque, setremarque] = useState<Comment[]>([]);

  const [Text, setText] = useState<string | null>(null);
  const evaluationLabels = ['Mauvais', 'Moyen', 'Bon', 'Très bon', 'Excellent'];
  const [comment, setComment] = useState('');
  const [RedirecttoEntretient, setRedirecttoEntretient] = useState<boolean>(false);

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

  useEffect(() => {
    // console.log(Application.Applicationbyid?.recruitementProcesses);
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

  return (
    <>
      {RedirecttoEntretient && <Navigate to={'/entretiens'} />}
      {/* manage entretiens {id} */}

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
              <div className="text-2xl font-semibold">{55}s</div>
            </div>
            <div className="flex items-center mt-2 flex-wrap sm:justify-start justify-center gap-1">
              {/* <button type="button" className="btn btn-danger gap-2">
                <IconPlayerPause />
              </button>

              <button type="button" className="btn btn-dark gap-2">
                <IconPlayerPlay />
              </button> */}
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
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Index;
