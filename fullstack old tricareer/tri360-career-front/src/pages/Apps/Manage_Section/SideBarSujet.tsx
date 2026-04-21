import { Field, Form, Formik, FormikHelpers } from 'formik';
import React, { Fragment, useEffect, useRef, useState } from 'react';
import Dropdown from '../../../components/Dropdown';
import { HiOutlineDotsVertical } from 'react-icons/hi';
import { useRedux } from '../../../hooks';
import { IRootState } from '../../../Redux/store';
import { Transition, Dialog } from '@headlessui/react';
import { IoIosAdd } from 'react-icons/io';
import { ApostSection, AputSection, SectionResponseSuccess } from '../../../Redux/actions';
import IconTrashLines from '../../../components/Icon/IconTrashLines';
import { SectionActionTypes } from '../../../Redux/SectionC/constants';
import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';

interface Values {
  nameSection: string;
  competance: string;
}
type SideBarProps = {
  scrollContainerRef: any;
  list: any;
  EditSujet: any;
  CurrSection: any;
  setEditSujet: (data: any) => void;
  setCurrSection?: (data: any) => void;
  showModelSection: any;
  showSectionMenu: any;
  setshowMenu: (data: any) => void;
};

function SideBar({ scrollContainerRef, list, EditSujet, CurrSection, setEditSujet, showModelSection, showSectionMenu, setshowMenu }: SideBarProps) {
  const INIT_STATE = {
    nomSujet: null,
  };
  const [showSectionModel, setshowSectionModel] = useState<any>(false);
  const [SectiontoEditData, setSectiontoEditData] = useState<any>([]);
  const [showSectionModelDelete, setshowSectionModelDelete] = useState<boolean>(false);
  const referenceRef = useRef<any>();
  const { dispatch, appSelector } = useRedux();
  const isRtl = appSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
  const { MsgSucess, error } = appSelector((state) => ({
    MsgSucess: state.SectionCReduce.msg || null,
    error: state.SectionCReduce.error || null,
  }));

  useEffect(() => {
    if (error) {
      ShowSweetAlert('error', error);
      console.log(error);
    }
  }, [error]);

  useEffect(() => {
    if (MsgSucess) {
      ShowSweetAlert('success', MsgSucess);
    }
  }, [MsgSucess]);

  const SubmitEditSujet = (values: any, { setSubmitting, resetForm }: FormikHelpers<any>) => {
    const EditedSujet = {
      idSection: SectiontoEditData.idSection,
      nameSection: values.nomSujet,
      competance: SectiontoEditData.competance,
      userId: SectiontoEditData.userId,
      active: true,
    };
    dispatch(AputSection(EditedSujet));
    setEditSujet(false);
    setSubmitting(false);
    resetForm();
  };

  const SubmitSection = (values: Values, { setSubmitting, resetForm }: FormikHelpers<Values>) => {
    const SectionData = {
      nameSection: values.nameSection,
      competance: values.competance,
      active: true,
    };
    dispatch(ApostSection(SectionData));
    setshowSectionModel(false);
    resetForm();
    setSubmitting(false);
  };

  const deleteSection = () => {
    const EditedSujet = {
      idSection: SectiontoEditData.idSection,
      nameSection: SectiontoEditData.nameSection,
      competance: SectiontoEditData.competance,
      userId: SectiontoEditData.userId,
      active: false,
    };
    dispatch(AputSection(EditedSujet));
    setshowSectionModelDelete(false);
    dispatch(SectionResponseSuccess(SectionActionTypes.CURRENT_SECTION_ID, 0));
  };

  useEffect(() => {
    setshowSectionModel(showModelSection);
  }, [showModelSection]);

  const handleDocumentClick = (event: any) => {
    if (referenceRef.current?.contains(event.target)) {
      return;
    }
    setEditSujet(false);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleDocumentClick);
    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
    };
  }, []);
  const [TopStart, setTopStart] = useState<boolean>(false);

  // useEffect(() => {
  //     const container = scrollContainerRef.current;
  //     if (container) {
  //         const containerHeight = container.getBoundingClientRect()
  //         console.log(containerHeight,'hs')
  //         if (containerHeight.top > 400) {
  //             setTopStart(true)
  //         }
  //         if (containerHeight.top < 400) {
  //             setTopStart(false)
  //         }
  //     }
  // })
  return (
    <>
      {list.length !== 0 && (
        <>
          <div className={`overlay bg-black/60 z-[5] w-full h-full rounded-md absolute hidden ${showSectionMenu ? '!block xl:!hidden' : ''}`} onClick={() => setshowMenu(!showSectionMenu)}></div>

          <div
            className={`bg-white border-solid flex flex-col  border-r-[1px] xl:block  dark:gray-50 w-[350px] max-w-full flex-none space-y-3 xl:relative absolute z-10 xl:h-auto h-full hidden  overflow-hidden  ${
              showSectionMenu ? '!block' : ''
            }`}
          >
            <div className=" p-5 space-y-3 h-full">
              <div className="flex flex-col h-[calc(75vh_-_45px)]   justify-between ">
                <div ref={scrollContainerRef} className={`overflow-y-auto overflow-hidden max-h-[560px]`}>
                  {list.map((item: any, key: number) => (
                    <div key={key} className="mx-[30px] my-[10px]">
                      {EditSujet && item.idSection === CurrSection ? (
                        <Formik initialValues={INIT_STATE} onSubmit={SubmitEditSujet}>
                          <Form ref={referenceRef}>
                            <Field autoFocus={true} id={item.idSecton} name="nomSujet" type="input" className="form-input" />
                            <button type="submit"></button>
                          </Form>
                        </Formik>
                      ) : (
                        <div
                          className={`border-solid flex items-center justify-between border-[1px] border-gray-200 py-[10px] px-[15px] rounded-[5px] ${
                            item.idSection === CurrSection && 'border-l-[3px] border-l-danger'
                          }`}
                          onClick={() => dispatch(SectionResponseSuccess(SectionActionTypes.CURRENT_SECTION_ID, item.idSection))}
                        >
                          <div>
                            <>{item.nameSection}</>
                          </div>
                          <div className="flex items-center gap-2 mr-2">
                            {item?.questions.length}

                            <div
                              className="dropdown"
                              onClick={(e: any) => {
                                if (e.clientY > 460) {
                                  setTopStart(true);
                                } else {
                                  setTopStart(false);
                                }
                              }}
                            >
                              <Dropdown
                                offset={[0, 8]}
                                placement={`${isRtl ? (TopStart ? 'top-start' : 'bottom-start') : TopStart ? 'top-end' : 'bottom-end'}`}
                                btnClassName="relative"
                                button={<HiOutlineDotsVertical className="w-4 h-4" />}
                              >
                                <ul className="text-dark dark:text-white-dark cursor-pointer  p-0 font-semibold dark:text-white-light/90">
                                  <li
                                    className="p-2 pl-3 hover:bg-gray-100"
                                    onClick={() => {
                                      setEditSujet(true);
                                      setSectiontoEditData(item);
                                    }}
                                  >
                                    Renommer
                                  </li>
                                  <li
                                    className="p-2 pl-3 hover:bg-gray-100 cursor-pointer text-danger"
                                    onClick={() => {
                                      setshowSectionModelDelete(true);
                                      setSectiontoEditData(item);
                                    }}
                                  >
                                    Supprimer
                                  </li>
                                </ul>
                              </Dropdown>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="m-[20px] mx-[30px]">
                  <button className="btn btn-danger w-full px-3 flex items-center justify-center gap-1" onClick={() => setshowSectionModel(true)}>
                    <span>
                      <IoIosAdd className="w-7 h-7" />
                    </span>
                    <span>Ajouter un sujet</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <Transition appear show={showSectionModel} as={Fragment}>
        <Dialog as="div" open={showSectionModel} onClose={() => setshowSectionModel(false)} className="relative z-50">
          <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-[black]/60" />
          </Transition.Child>
          <div className="fixed inset-0 z-[999] overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4">
              <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                <div className="flex items-center space-x-5">
                  <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                  <div className="flex flex-col">
                    <h2 className="text-xl font-semibold text-gray-700">Créer Section</h2>
                    <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour Créer Section.</p>
                  </div>
                </div>

                <div className=" space-y-4  mt-4 border-t">
                  <div className="p-1 mt-3">
                    <Formik
                      initialValues={{
                        nameSection: '',
                        competance: '',
                      }}
                      onSubmit={SubmitSection}
                    >
                      <Form>
                        <div className="grid gap-5">
                          <div>
                            <label htmlFor="taskTitle">Name Section</label>
                            <Field id="title" name="nameSection" type="text" className="form-input" placeholder="Enter Name Section" />
                          </div>
                          <div>
                            <label htmlFor="taskTag">competance</label>
                            <Field id="tags" name="competance" type="text" className="form-input" placeholder="Enter Tag" />
                          </div>
                        </div>
                        <div className="flex justify-end items-center mt-8">
                          <button onClick={() => setshowSectionModel(false)} type="button" className="btn btn-outline-danger">
                            Cancel
                          </button>
                          <button type="submit" className="btn btn-primary ltr:ml-4 rtl:mr-4">
                            Save
                          </button>
                        </div>
                      </Form>
                    </Formik>
                  </div>
                </div>
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
      </Transition>

      <Transition appear show={showSectionModelDelete} as={Fragment}>
        <Dialog as="div" open={showSectionModelDelete} onClose={() => setshowSectionModelDelete(false)} className="relative z-50">
          <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-[black]/60" />
          </Transition.Child>
          <div className="fixed inset-0 z-[999] overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4">
              <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                <div className="flex items-center space-x-5">
                  <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                  <div className="flex flex-col">
                    <h2 className="text-xl font-semibold text-gray-700">Delete Section.</h2>
                    <p className="text-sm text-gray-500 font-normal leading-relaxed">Delete Section.</p>
                  </div>
                </div>
                <div className=" space-y-4  mt-4 border-t">
                  <div className="p-1 mt-3 text-center">
                    <div className="text-white bg-danger ring-4 ring-danger/30 p-4 rounded-full w-fit mx-auto">
                      <IconTrashLines className="w-7 h-7 mx-auto" />
                    </div>
                    <div className="sm:w-3/4 mx-auto mt-5">Are you sure you want to delete ?</div>

                    <div className="flex justify-center items-center mt-8">
                      <button type="button" className="btn btn-outline-danger" onClick={() => setshowSectionModelDelete(false)}>
                        Cancel
                      </button>
                      <button type="button" className="btn btn-danger ltr:ml-4 rtl:mr-4" onClick={deleteSection}>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
export default SideBar;
