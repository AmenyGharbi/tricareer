import { Link, useNavigate } from 'react-router-dom';
import IconTrashLines from '../../../components/Icon/IconTrashLines';
import { useRedux } from '../../../hooks';
import { Fragment, useEffect, useState } from 'react';
import { AfetchSection, DeleteExaman, fetchExaman, fetchQuestionByIdSection, PutExaman, RpostExamanwithQuestions } from '../../../Redux/actions';
import { Transition, Dialog } from '@headlessui/react';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import IconStar from '../../../components/Icon/IconStar';
import IconNotesEdit from '../../../components/Icon/IconNotesEdit';
import { MdAdd } from 'react-icons/md';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { GiDuration } from 'react-icons/gi';
import Countdown, { zeroPad } from 'react-countdown';
import { IconEyeEdit, IconPlus, IconQuestionMark } from '@tabler/icons-react';
import IconMenuScrumboard from '../../../components/Icon/Menu/IconMenuScrumboard';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import IconEye from '../../../components/Icon/IconEye';

interface Values {
  title: string;
  description: string;
}

const Examan = () => {
  const [filteredExamans, setfilteredExamans] = useState<any[]>([]);
  const [Sections, setSections] = useState<any[]>([]);
  const [QuestionByIdSec, setQuestionByIdSec] = useState<any[]>([]);
  const [ShowAddModel, setShowAddModel] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [ShowEditModal, setShowEditModal] = useState<boolean>(false);
  const [ExamanToDesactivateId, setExamanToDesactivateId] = useState<number>(0);
  const [ExamanToEdit, setExamanToEdit] = useState<any>([]);
  const [activeTab, setActiveTab] = useState<number>(1);
  const [selectedQuestions, setSelectedQuestions] = useState<number[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<number | null>(null);

  const { dispatch, appSelector } = useRedux();
  const navigate = useNavigate();
  const { ExamanData, SectionsData, QuestionByIdSection } = appSelector((state: any) => ({
    ExamanData: state.ExamanCReduce,
    SectionsData: state.SectionCReduce,
    QuestionByIdSection: state.QuestionCReduce,
  }));

  useEffect(() => {
    dispatch(fetchExaman());
    dispatch(AfetchSection());
  }, []);

  useEffect(() => {
    setfilteredExamans(ExamanData.Examans);
  }, [ExamanData.Examans]);

  useEffect(() => {
    setSections(SectionsData.Section);
  }, [SectionsData.Section]);

  const deleteExamen = () => {
    if (ExamanToDesactivateId !== 0) {
      dispatch(DeleteExaman(ExamanToDesactivateId));
      setShowDeleteModal(false);
    }
  };

  const loadQuestionsBySectionId = (id: any) => {
    dispatch(fetchQuestionByIdSection(id));
  };

  useEffect(() => {
    setQuestionByIdSec(QuestionByIdSection.QuestionByIdSection);
  }, [QuestionByIdSection.QuestionByIdSection]);

  const handleQuestionSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const questionId = parseInt(e.target.value, 10);
    if (e.target.checked) {
      setSelectedQuestions((prevState) => [...prevState, questionId]);
    } else {
      setSelectedQuestions((prevState) => prevState.filter((id) => id !== questionId));
    }
  };

  const handleSubmitExamna = (values: Values, { setSubmitting, resetForm }: FormikHelpers<Values>) => {
    const date = new Date();

    if (activeTab === 2) {
      const ExamanWithQuestionObject = {
        userId: null,
        description: values.description,
        titre: values.title,
        active: true,
        dateCreation: date,
        questionListId: selectedQuestions,
      };
      dispatch(RpostExamanwithQuestions(ExamanWithQuestionObject));
      resetForm();
      setShowAddModel(false);
      setActiveTab(1);
      setSelectedSectionId(null);
      setSelectedQuestions([]);
      setQuestionByIdSec([]);
    } else if (ShowEditModal) {
      const PutExamanData = {
        idExaman: ExamanToEdit.idExaman,
        userId: ExamanToEdit.userId,
        description: ExamanToEdit.description,
        titre: ExamanToEdit.titre,
        dateCreation: ExamanToEdit.dateCreation,
        active: true,
      };
      dispatch(PutExaman(PutExamanData));
      resetForm();
      setShowEditModal(false);
    } else {
      setActiveTab(activeTab + 1);
    }
    setSubmitting(false);
  };

  const [dataEx, setDataEx] = useState<any[]>([]);

  useEffect(() => {
    const updatedDataEx = filteredExamans.map((ex: any) => {
      let DurationEx = 0;
      const ListSection: number[] = [];
      ex.detailsExamen.forEach((d: any) => {
        Sections.forEach((s: any) => {
          const id = s.questions.find((q: any) => q.idQuestion === d.idQuestion)?.idSection;
          const Duration = s.questions.find((q: any) => q.idQuestion === d.idQuestion)?.durée;
          if (id && !ListSection.includes(id)) {
            ListSection.push(id);
          }
          if (Duration) {
            let sDuration = Duration.replace('m', '').replace('s', '');
            let lsd: string[] = sDuration.split(':');
            let tot: number = 0;
            if (lsd.length > 1) {
              tot = parseInt(lsd[0]) * 60 + parseInt(lsd[1]);
            } else if (lsd.length === 1) {
              tot = parseInt(lsd[1]);
            }
            DurationEx = DurationEx + tot * 1000;
          }
        });
      });

      return { idExaman: ex.idExaman, ListSection, DurationEx };
    });
    setDataEx(updatedDataEx);
  }, [Sections, filteredExamans]);

  const onCloseModel = () => {
    setActiveTab(1);
    setSelectedSectionId(null);
    setQuestionByIdSec([]);
    setShowAddModel(false);
  };

  return (
    <div className="w-full pl-5">
      <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 w-full">
        <div className="w-full h-[calc(100vh_-_148px)]  ">
          <div className="flex justify-start mb-4">
            <div className="flex items-center space-x-5">
              <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
              <div className="flex flex-col">
                <h2 className="text-xl font-semibold text-gray-700 capitalize">Examan</h2>
              </div>
            </div>
          </div>
          <div className=" grid grid-cols-1  sm:grid-cols-4  gap-4 ">
            <div onClick={() => setShowAddModel(true)} className={` p-0 flex flex-row items-center border border-dashed border-primary  rounded-md hover:shadow-lg w-full text-primary cursor-pointer`}>
              <div className="flex flex-col items-center w-full">
                <div>
                  <IconPlus className=" w-20 h-20"></IconPlus>
                </div>
                <div className="text-xl font-semibold"> Ajouter Examen</div>
              </div>
            </div>
            {filteredExamans.length ? (
              filteredExamans.map((examan) => (
                <div className="group flex  flex-row">
                  <div className="flex flex-col items-center justify-center p-1 hidden group-hover:block  ">
                    <div>
                      <Tippy content="Modifier Détail Examin">
                        <button
                          type="button"
                          className="text-success p-1 rounded-full bg-gray-200 dark:bg-dark/40 hover:bg-red-200  dark:hover:bg-dark"
                          onClick={() => navigate(`/DetailExaman/${examan.titre}/${examan.idExaman}`)}
                        >
                          <IconEyeEdit className="h-5 w-5" />
                        </button>
                      </Tippy>
                    </div>
                    <div>
                      <Tippy content="Modifier Titre Examen">
                        <button
                          type="button"
                          className="text-info p-1 rounded-full bg-gray-200 dark:bg-dark/40 hover:bg-red-200  dark:hover:bg-dark"
                          onClick={() => {
                            setShowEditModal(true);
                            setExamanToEdit(examan);
                          }}
                        >
                          <IconNotesEdit className="h-5 w-5" />
                        </button>
                      </Tippy>
                    </div>
                    <div>
                      <Tippy content="Supprimze ete Examen">
                        <button
                          type="button"
                          className="text-danger p-1 rounded-full  bg-gray-200 dark:bg-dark/40 hover:bg-red-200  dark:hover:bg-dark"
                          onClick={() => {
                            setShowDeleteModal(true);
                            setExamanToDesactivateId(examan.idExaman);
                          }}
                        >
                          <IconTrashLines className="h-5 w-5" />
                        </button>
                      </Tippy>
                    </div>
                  </div>
                  <div
                    onClick={() => navigate(`/DetailExaman/${examan.titre}/${examan.idExaman}`)}
                    className={` group hover:bg-red-100  panel p-0 flex flex-col border rounded-base hover:shadow-lg   w-full cursor-pointer`}
                    key={examan.idExaman}
                  >
                    <div className="relative p-5">
                      <div className=" flex items-center justify-between  h-10">
                        <div className="flex sticky top-0 ">
                          <div className="font-semibold line-clamp-2">{examan.titre}</div>
                        </div>
                      </div>
                      {/* <Link to={`/DetailExaman/${examan.titre}/${examan.idExaman}`}> */}
                      <PerfectScrollbar className="w-full  min-h-[70px] max-h-[70px]">
                        <div className={`w-full dark:bg-white-dark/20 `}>
                          <div className="flex text-white-dark mt-2">{examan.description}</div>
                        </div>
                      </PerfectScrollbar>
                      {/* </Link> */}
                    </div>
                    <div className="flex w-full items-center justify-between border-t-[1px] p-3 px-5">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <div>
                            <span>
                              <HiOutlineDocumentText className="w-5 h-5" strokeWidth={1} />
                            </span>
                          </div>
                          <div className="text-[0.8rem]">{dataEx.find((ex) => ex.idExaman === examan.idExaman)?.ListSection.length} sujets</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div>
                            <span>
                              <GiDuration className="w-5 h-5 text-warning" strokeWidth={1} />
                            </span>
                          </div>
                          <div className="text-[0.8rem]">
                            {dataEx.find((ex) => ex.idExaman === examan.idExaman)?.DurationEx && (
                              <Countdown autoStart={false} date={Date.now() + dataEx.find((ex) => ex.idExaman === examan.idExaman)?.DurationEx} renderer={renderer}></Countdown>
                            )}
                          </div>
                        </div>
                      </div>
                      <span className="text-danger text-md font-bold text-[0.8rem]">{examan.dateCreation && new Date(examan.dateCreation).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center sm:min-h-[300px] min-h-[400px] font-semibold text-lg h-full">No data available</div>
            )}
          </div>

          <Transition appear show={showDeleteModal} as={Fragment}>
            <Dialog as="div" open={showDeleteModal} onClose={() => setShowDeleteModal(false)} className="relative z-[51]">
              <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                <div className="fixed inset-0 bg-[black]/60" />
              </Transition.Child>

              <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center px-4 py-8">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                  >
                    <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark  px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                      <div className="flex items-center space-x-5">
                        <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                        <div className="flex flex-col">
                          <h2 className="text-xl font-semibold text-gray-700">Delete Examan.</h2>
                          <p className="text-sm text-gray-500 font-normal leading-relaxed">Delete Examan.</p>
                        </div>
                      </div>
                      <div className=" space-y-4  mt-4 border-t">
                        <div className="p-1 mt-3 text-center">
                          <div className="text-white bg-danger ring-4 ring-danger/30 p-4 rounded-full w-fit mx-auto">
                            <IconTrashLines className="w-7 h-7 mx-auto" />
                          </div>
                          <div className="sm:w-3/4 mx-auto mt-5">Are you sure you want to delete Examen?</div>

                          <div className="flex justify-center items-center mt-8">
                            <button type="button" className="btn btn-outline-danger" onClick={() => setShowDeleteModal(false)}>
                              Cancel
                            </button>
                            <button type="button" className="btn btn-danger ltr:ml-4 rtl:mr-4" onClick={deleteExamen}>
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition>

          <Transition appear show={ShowAddModel} as={Fragment}>
            <Dialog as="div" open={ShowAddModel} onClose={onCloseModel} className="relative z-[51]">
              <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                <div className="fixed inset-0 bg-[black]/60" />
              </Transition.Child>

              <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-top justify-center px-4 py-8">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                  >
                    <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-5xl text-black dark:text-white-dark  bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-5 w-full">
                      <div className="flex items-center space-x-5">
                        <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
                        <div className="flex flex-col">
                          <h2 className="text-xl font-semibold text-gray-700">Créer Examan.</h2>
                          <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour Créer Examan.</p>
                        </div>
                      </div>
                      <div className="space-y-4  mt-4 border-t  h-[calc(85vh_-_150px)]">
                        <div className="p-1 mt-3 h-full">
                          <div className="inline-block h-full w-full">
                            <div className="relative z-[1]">
                              <div
                                className={`${activeTab === 1 ? 'w-[25%]' : activeTab === 2 ? 'w-[75%]' : ''}
            bg-primary w-[15%] h-1 absolute ltr:left-0 rtl:right-0 top-[30px] m-auto -z-[1] transition-[width]`}
                              ></div>
                              <ul className="mb-5 grid grid-cols-2">
                                <li className=" flex flex-col w-full items-center">
                                  <button
                                    type="button"
                                    className={`${activeTab === 1 ? '!border-primary  text-primary' : ''}
                    border-[3px] border-[#f3f2ee] bg-white dark:bg-[#253b5c] dark:border-[#1b2e4b] text-gray-500 flex justify-center items-center w-16 h-16 rounded-full`}
                                    onClick={() => setActiveTab(1)}
                                  >
                                    <IconMenuScrumboard className="w-8 h-8" />
                                  </button>
                                  <span className={`${activeTab === 1 ? 'text-primary ' : ''}text-center block mt-2`}>Inforamtion Générale</span>
                                </li>

                                <li className=" flex flex-col w-full items-center">
                                  <button
                                    type="button"
                                    className={`${activeTab === 2 ? '!border-primary text-primary' : ''}
                    border-[3px] border-[#f3f2ee] bg-white dark:bg-[#253b5c] dark:border-[#1b2e4b] text-gray-500  flex justify-center items-center w-16 h-16 rounded-full`}
                                    onClick={() => setActiveTab(2)}
                                  >
                                    <IconQuestionMark className="w-8 h-8" />
                                  </button>
                                  <span className={`${activeTab === 2 ? 'text-primary ' : ''}text-center block mt-2`}>Choisir Question</span>
                                </li>
                              </ul>
                            </div>
                            <Formik
                              initialValues={{
                                title: '',
                                description: '',
                              }}
                              onSubmit={handleSubmitExamna}
                            >
                              <Form className="flex flex-col justify-between h-full">
                                {activeTab === 1 && (
                                  <div className=" felx space-y-3">
                                    <label>Titre</label>
                                    <Field type="text" name="title" placeholder="Entrer le Titre" className="form-input mb-2" />
                                    <label>Description</label>
                                    <Field type="text" name="description" placeholder="Entrer le description" className="form-input" />
                                  </div>
                                )}
                                {activeTab === 2 && (
                                  <div className="grid grid-cols-2 gap-8 h-full ">
                                    <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 w-full h-[calc(75vh_-_150px)]">
                                      <ul>
                                        {Sections.map((section) => (
                                          <li key={section.idSection}>
                                            <button
                                              type="button"
                                              className={`mb-2 w-full flex justify-between items-center p-2 border hover:bg-gray-100 dark:hover:bg-[#181F32] rounded-md dark:hover:text-primary hover:text-danger font-medium h-10 ${
                                                selectedSectionId === section.idSection
                                                  ? 'bg-gray-200 dark:bg-[#181F32] text-danger dark:text-white'
                                                  : 'bg-white dark:bg-[#060818] text-gray-700 dark:text-gray-300'
                                              }`}
                                              onClick={() => {
                                                loadQuestionsBySectionId(section.idSection);
                                                setSelectedSectionId(section.idSection);
                                              }}
                                            >
                                              <span>{section.nameSection}</span>
                                              {selectedSectionId === section.idSection && <IconStar />}
                                            </button>
                                          </li>
                                        ))}
                                      </ul>
                                    </PerfectScrollbar>
                                    <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 w-full  h-[calc(75vh_-_150px)]">
                                      <ul className="flex flex-col gap-1">
                                        {selectedSectionId &&
                                          QuestionByIdSec.map((question) => (
                                            <li key={question.idQuestion} className="flex gap-1 items-center">
                                              <div className="flex w-full">
                                                <div className="bg-[#f1f2f3] dark:bg-[#1b2e4b] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-white-light dark:border-[#17263c]">
                                                  <input
                                                    type="checkbox"
                                                    className="form-checkbox border-white-light dark:border-white-dark ltr:mr-0 rtl:ml-0"
                                                    id={question.idQuestion.toString()}
                                                    value={question.idQuestion}
                                                    checked={selectedQuestions.includes(question.idQuestion)}
                                                    onChange={handleQuestionSelection}
                                                  />
                                                </div>
                                                <textarea
                                                  id="checkLeft"
                                                  placeholder="Checkbox"
                                                  readOnly
                                                  defaultValue={question.nameQuestion}
                                                  className="form-input ltr:rounded-l-none rtl:rounded-r-none"
                                                />
                                              </div>
                                              {/* <div>
                                                <input
                                                  type="checkbox"
                                                  id={question.idQuestion.toString()}
                                                  value={question.idQuestion}
                                                  onChange={handleQuestionSelection}
                                                  checked={selectedQuestions.includes(question.idQuestion)}
                                                />
                                              </div>
                                              <div>
                                                <label htmlFor={question.idQuestion.toString()}>{question.nameQuestion}</label>
                                              </div> */}
                                            </li>
                                          ))}
                                      </ul>
                                    </PerfectScrollbar>
                                  </div>
                                )}
                                <div className="flex justify-between">
                                  <button type="button" className={`btn btn-dark  mt-3 ${activeTab === 1 ? 'hidden' : ''}`} onClick={() => setActiveTab(activeTab - 1)}>
                                    Retour
                                  </button>
                                  <button type="submit" className="btn btn-danger ltr:ml-auto rtl:mr-auto mt-3">
                                    {activeTab === 2 ? 'Terminer' : 'Suivant'}
                                  </button>
                                </div>
                              </Form>
                            </Formik>
                          </div>
                        </div>
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition>

          <Transition appear show={ShowEditModal} as={Fragment}>
            <Dialog as="div" open={ShowEditModal} onClose={() => setShowEditModal(false)} className="relative z-50">
              <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                <div className="fixed inset-0 bg-[black]/60" />
              </Transition.Child>
              <div className="fixed inset-0 z-[999] overflow-y-auto">
                <div className="flex items-center justify-center min-h-screen px-4">
                  <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                    <div className="flex items-center space-x-5">
                      <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                      <div className="flex flex-col">
                        <h2 className="text-xl font-semibold text-gray-700">Edit Examan.</h2>
                        <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour Edit Examan.</p>
                      </div>
                    </div>
                    <div className=" space-y-4  mt-4 border-t">
                      <div className="p-1 mt-3">
                        <Formik
                          initialValues={{
                            title: ExamanToEdit.titre,
                            description: ExamanToEdit.description,
                          }}
                          onSubmit={handleSubmitExamna}
                        >
                          {({ setFieldValue }) => (
                            <Form>
                              <div className="grid gap-5">
                                <div>
                                  <label>Title</label>
                                  <Field
                                    id="title"
                                    name="titre"
                                    type="text"
                                    className="form-input"
                                    placeholder="Enter Title"
                                    value={ExamanToEdit.titre}
                                    onChange={(e: any) => {
                                      setExamanToEdit({
                                        ...ExamanToEdit,
                                        [e.target.name]: e.target.value,
                                      });
                                      setFieldValue(e.target.name, e.target.value);
                                    }}
                                  />
                                </div>
                                <div>
                                  <label>description</label>
                                  <Field
                                    id="description"
                                    name="description"
                                    type="text"
                                    className="form-input"
                                    placeholder="Enter description"
                                    value={ExamanToEdit.description}
                                    onChange={(e: any) => {
                                      setExamanToEdit({
                                        ...ExamanToEdit,
                                        [e.target.name]: e.target.value,
                                      });
                                      setFieldValue(e.target.name, e.target.value);
                                    }}
                                  />
                                </div>
                              </div>
                              <div className="flex justify-end items-center mt-8">
                                <button onClick={() => setShowEditModal(false)} type="button" className="btn btn-outline-danger">
                                  Cancel
                                </button>
                                <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4">
                                  Save
                                </button>
                              </div>
                            </Form>
                          )}
                        </Formik>
                      </div>
                    </div>
                  </Dialog.Panel>
                </div>
              </div>
            </Dialog>
          </Transition>
        </div>
      </PerfectScrollbar>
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

export default Examan;
