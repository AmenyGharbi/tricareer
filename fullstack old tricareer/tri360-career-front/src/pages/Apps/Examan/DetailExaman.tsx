import { useParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AnimateHeight from 'react-animate-height';
import { Dialog, Transition } from '@headlessui/react';
import { Formik, Form, FormikHelpers, FormikValues } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { AfetchSection, AfetchSectionByidExaman, DeleteQuestionDetailExaman, DeleteSectionDetailExaman, fetchQuestionByIdSection, RpostDetailExaman } from '../../../Redux/actions';
import IconX from '../../../components/Icon/IconX';
import IconStar from '../../../components/Icon/IconStar';
import PerfectScrollbar from 'react-perfect-scrollbar';

interface Section {
  idSection: number;
  nameSection: string | null;
  competance: string | null;
  questions: Question[];
}

interface Answer {
  id: number;
  label: string | null;
}

interface Question {
  idQuestion: number;
  nameQuestion: string | null;
  durée: number | null;
  score: string | null;
  answers: Answer[];
}

interface Examan {
  idExaman: number;
  titre: string | null;
  description: string | null;
}
type DetailExamanProps = {
  idExam: any;
  ModVis?: boolean;
  nameEx?: any;
  CloseModel?: (data: boolean) => void;
};
const DetailExamen = ({ idExam, ModVis, CloseModel, nameEx }: DetailExamanProps) => {
  const [addSectionModal, setAddSectionModal] = useState(false);
  const [sections, setSections] = useState<Section[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<number[]>([]);
  const [selectedSectionId, setSelectedSectionId] = useState<number | null>(null);
  const [sectionsWithQuestions, setSectionsWithQuestions] = useState<Section[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const [vis, setvis] = useState<boolean>(false);

  const { Nameexaman, idex } = useParams();

  const [id, setid] = useState<any>();

  useEffect(() => {
    if (idExam) {
      setid(idExam);
    }
    if (idex) {
      setid(idex);
    }
    setQuestions([]);
  }, []);

  const dispatch = useDispatch();

  const { SectionData, QuestionData, Examan } = useSelector((state: any) => ({
    SectionData: state.SectionCReduce,
    QuestionData: state.QuestionCReduce,
    Examan: state.ExamanCReduce,
  }));

  useEffect(() => {
    dispatch(AfetchSectionByidExaman(parseInt(id!)));
  }, [id, Examan.loading]);

  useEffect(() => {
    if (SectionData.SectionByIdExaman) {
      setSectionsWithQuestions(SectionData.SectionByIdExaman);
    }
  }, [SectionData.SectionByIdExaman]);

  useEffect(() => {
    if (SectionData.Section) {
      setSections(SectionData.Section);
    }
  }, [SectionData.Section]);

  useEffect(() => {
    if (QuestionData) {
      // setQuestions(QuestionData.QuestionByIdSection);
      const questionIdsToRemove = sectionsWithQuestions.flatMap((item: any) => item.questions.map((q: any) => q.idQuestion));
      const filteredQuestions = QuestionData.QuestionByIdSection.filter((q: any) => !questionIdsToRemove.includes(q.idQuestion));

      setQuestions(filteredQuestions);
    }
  }, [QuestionData]);

  const handleQuestionSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const questionId = parseInt(e.target.value, 10);
    if (e.target.checked) {
      setSelectedQuestions((prevState) => [...prevState, questionId]);
    } else {
      setSelectedQuestions((prevState) => prevState.filter((id) => id !== questionId));
    }
  };

  const SubmitNewQuestionToExaman = (values: any, { setSubmitting, resetForm }: FormikHelpers<any>) => {
    values.listNewQuestion = selectedQuestions;
    values.listNewQuestion.map((item: any) => {
      const detailexamandata = {
        idExaman: parseInt(id!),
        idQuestion: parseInt(item),
      };
      dispatch(RpostDetailExaman({ dataEx: detailexamandata, ExamanId: parseInt(id!) }));
    });
    setAddSectionModal(false);
    setSelectedQuestions([]);
    setSubmitting(false);

    if (vis) {
      setvis(false);
    }
  };

  const toggleQuestion = (questionId: number) => {
    setActiveQuestionId(activeQuestionId === questionId ? null : questionId);
  };

  const handleDeleteSection = (SectionData: any) => {
    dispatch(DeleteSectionDetailExaman({ DeleteData: { idSection: SectionData.idSection, idExaman: parseInt(id!) }, ExamanId: parseInt(id!) }));
    dispatch(AfetchSectionByidExaman(parseInt(id!)));
  };

  const HandleDeleteQuestionFromSectionEx = (data: any) => {
    dispatch(DeleteQuestionDetailExaman({ DeleteData: { idQuestion: data.idQuestion, idExaman: parseInt(id!) }, ExamanId: parseInt(id!) }));
    dispatch(AfetchSectionByidExaman(parseInt(id!)));
  };

  const onCloseModel = () => {
    setSelectedSectionId(null);
    setQuestions([]);
    setAddSectionModal(false);
  };

  return (
    <>
      <div className="flex  justify-between items-center mb-4">
        <div className="  max-w-[80%]">
          <div className="flex items-center space-x-5">
            <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold text-gray-700 capitalize">Examen : {ModVis ? nameEx : Nameexaman}</h2>
            </div>
          </div>
        </div>
        <div className="flex items-center flex-wrap sm:justify-start justify-center gap-1">
          <button
            className={` ${vis && 'hidden'} ${ModVis ? 'btn btn-danger shadow-danger' : 'btn btn-danger shadow-danger rounded-full'}`}
            onClick={() => {
              if (ModVis === true) {
                setvis(true);
              } else {
                setAddSectionModal(true);
              }
              dispatch(AfetchSection());
            }}
          >
            Ajouter / Modifier Question
          </button>
          {ModVis && (
            <button className={`btn btn-success shadow-success  ${vis && 'hidden'}`} onClick={() => CloseModel?.(false)}>
              Terminer
            </button>
          )}
        </div>
      </div>
      {vis === true ? (
        <div className="p-5">
          <Formik
            initialValues={{
              listNewQuestion: [],
            }}
            onSubmit={SubmitNewQuestionToExaman}
          >
            <Form>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <ul>
                    {sections.map((section) => (
                      <li key={section.idSection}>
                        <button
                          type="button"
                          className={`mb-2 w-full flex justify-between items-center p-2 border hover:bg-gray-100 dark:hover:bg-[#181F32] rounded-md dark:hover:text-primary hover:text-danger font-medium h-10 ${
                            selectedSectionId === section.idSection ? 'bg-gray-200 dark:bg-[#181F32] text-danger dark:text-white' : 'bg-white dark:bg-[#060818] text-gray-700 dark:text-gray-300'
                          }`}
                          onClick={() => {
                            dispatch(fetchQuestionByIdSection(section.idSection));
                            setSelectedSectionId(section.idSection);
                          }}
                        >
                          <span>{section.nameSection}</span>
                          {selectedSectionId === section.idSection && <IconStar />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <ul>
                    {questions.map((question) => (
                      <li key={question.idQuestion}>
                        <label>
                          <input type="checkbox" value={question.idQuestion} onChange={handleQuestionSelection} checked={selectedQuestions.includes(question.idQuestion)} />
                          {question.nameQuestion}
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex justify-end items-center mt-8">
                <button type="button" className="btn btn-outline-danger" onClick={() => setvis(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-danger ltr:ml-4 rtl:mr-4">
                  Save
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      ) : (
        <>
          {(sectionsWithQuestions || []).map((section: any) => (
            <div key={section.idSection} className="mt-4 panel lg:col-span-7 rounded-lg overflow-hidden shadow-lg bg-white border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold">{section.nameSection}</h3>
                <div>
                  <div className="flex">
                    <button className="btn btn-sm btn-outline-dark mr-2">Modifier</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteSection(section)}>
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid  sm:grid-cols-1 xl:grid-cols-1 gap-6 mb-6 ">
                {section.questions.map((question: any) => (
                  <div key={question.idQuestion} className="responsive border border-gray-200 rounded-md overflow-hidden">
                    <button
                      type="button"
                      className="flex items-center justify-between w-full px-4 py-3 bg-gray-100  hover:bg-red-100 focus:outline-none"
                      onClick={() => toggleQuestion(question.idQuestion)}
                    >
                      <span className="text-lg font-medium ">{question.nameQuestion}</span>
                      <span className="text-gray-600">{question.durée} Seconde</span>
                    </button>
                    <AnimateHeight duration={300} height={activeQuestionId === question.idQuestion ? 'auto' : 0}>
                      <div className="p-4 bg-gray-50">
                        <ul className="list-disc list-inside">
                          {question.answers.map((answer: any) => (
                            <li key={answer.id} className="text-gray-700">
                              {answer.label}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex justify-end">
                          <button className="btn btn-sm btn-danger" onClick={() => HandleDeleteQuestionFromSectionEx(question)}>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </AnimateHeight>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      )}

      <Transition appear show={addSectionModal} as={React.Fragment}>
        <Dialog as="div" open={addSectionModal} onClose={onCloseModel} className="relative z-[51]">
          <Transition.Child as={React.Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-[black]/60" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center ">
              <Transition.Child
                as={React.Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-5xl text-black dark:text-white-dark  bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-5 w-full">
                  <div className="flex items-center space-x-5">
                    <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                    <div className="flex flex-col">
                      <h2 className="text-xl font-semibold text-gray-700">Ajouter Section.</h2>
                      <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour Ajouter Section.</p>
                    </div>
                  </div>
                  <div className=" space-y-4  mt-4 border-t">
                    <div className="p-1 mt-3">
                      <Formik
                        initialValues={{
                          listNewQuestion: [],
                        }}
                        onSubmit={SubmitNewQuestionToExaman}
                      >
                        <Form>
                          <PerfectScrollbar className="relative ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5 w-full">
                            <div className="grid grid-cols-2 gap-8 max-h-[200px]">
                              <div>
                                <ul>
                                  {sections.map((section) => (
                                    <li key={section.idSection}>
                                      <button
                                        type="button"
                                        className={`mb-2 w-full flex justify-between items-center p-2 border hover:bg-gray-100 dark:hover:bg-[#181F32] rounded-md dark:hover:text-primary hover:text-danger font-medium h-10 ${
                                          selectedSectionId === section.idSection
                                            ? 'bg-gray-200 dark:bg-[#181F32] text-danger dark:text-white'
                                            : 'bg-white dark:bg-[#060818] text-gray-700 dark:text-gray-300'
                                        }`}
                                        onClick={() => {
                                          dispatch(fetchQuestionByIdSection(section.idSection));
                                          setSelectedSectionId(section.idSection);
                                        }}
                                      >
                                        <span>{section.nameSection}</span>
                                        {selectedSectionId === section.idSection && <IconStar />}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <ul className="flex flex-col gap-1">
                                  {selectedSectionId &&
                                    questions.map((question) => (
                                      <li key={question.idQuestion} className="flex gap-2 items-center">
                                        <div>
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
                                        </div>
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            </div>
                          </PerfectScrollbar>
                          <div className="flex justify-end items-center ">
                            <button type="button" className="btn btn-outline-danger" onClick={() => setAddSectionModal(false)}>
                              Cancel
                            </button>
                            <button type="submit" className="btn btn-danger ltr:ml-4 rtl:mr-4">
                              Save
                            </button>
                          </div>
                        </Form>
                      </Formik>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default DetailExamen;
