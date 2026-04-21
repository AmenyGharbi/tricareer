import React from 'react';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { useEffect, useMemo, useState } from 'react';
import IconPlus from '../../../components/Icon/IconPlus';
import Tippy from '@tippyjs/react';
import IconArchive from '../../../components/Icon/IconArchive';
import IconRefresh from '../../../components/Icon/IconRefresh';
import { useRedux } from '../../../hooks';
import { AfetchJobPosting, DisplayCVACTION, DownloadCVaCTION, fetchApplication, PostApplication, PutApplication } from '../../../Redux/actions';

import IconCircleCheck from '../../../components/Icon/IconCircleCheck';
import { Transition, Dialog } from '@headlessui/react';

import { Field, Form, Formik, FormikHelpers } from 'formik';
import { PostHistApp } from '../../../Redux/Histapp/actions';
import IconDownload from '../../../components/Icon/IconDownload';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { FetchAIAction } from '../../../Redux/AI/actions';
import { Box, Button, Menu } from '@mantine/core';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { IconUserCircle, IconX } from '@tabler/icons-react';

const Soumissions = () => {
  const [addApplicationModal, setAddApplicationModal] = useState(false);
  const [JobPostingD, setJobPostingD] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [initialRecords, setInitialRecords] = useState<any[]>([]);
  const [recordsData, setRecordsData] = useState(initialRecords);
  const [AppPdf, setAppPdf] = useState<any>();
  const [search, setSearch] = useState('');

  const [sortStatus, setSortStatus] = useState<any>({
    columnAccessor: 'id',
    direction: 'asc',
  });

  const { dispatch, appSelector } = useRedux();

  const { Application, Notif, AiRes } = appSelector((state: any) => ({
    Application: state.ApplicationCReduce,
    Notif: state.AnswerReduce,
    AiRes: state.AiReduce,
  }));

  useEffect(() => {
    dispatch(FetchAIAction());
    dispatch(fetchApplication());
    dispatch(AfetchJobPosting());
  }, []);

  useEffect(() => {
    setJobPostingD(Application.JobPosting);
  }, [Application.JobPosting]);

  useEffect(() => {
    // setPage(1);
    const FiltredData = Application.Applications.filter((x: any) => x.idState === 1);

    setInitialRecords(
      FiltredData.map((item: any) => ({
        appdata: item,
        id: item.applicationId,
        nameApplication: item.nameApplication,
        correspondance: AiRes.Ais.find((Ai: any) => Ai.applicationId === item.applicationId)?.result,
        pipline: item.idState === 1 ? 'filtrage' : item.idState === 6 ? 'application' : 'archive',
        jobPosting: item.jobPosting?.positionTitle,
        applicationDate: formatDateTime(item.applicationDate),
      }))
    );

    console.log(FiltredData);
  }, [Application]);

  const initialVal = {
    nameApplication: '',
    jobPostingId: 0,
    applicationDate: '',
    cvPath: '',
    email: '',
    phoneNumber: null,
    userId: 2,
    idState: 1,
  };
  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  useEffect(() => {
    setRecordsData(initialRecords);
  }, [initialRecords]);

  useEffect(() => {
    setInitialRecords(() => {
      return initialRecords.filter((item: any) => {
        return item?.nameApplication?.toLowerCase().includes(search.toLowerCase());
      });
    });
  }, [search]);

  const getRandomReal0to100 = () => {
    return Math.random() * 100;
  };

  const handleFileChange = (e: any) => {
    setAppPdf(e.target.files[0]);
    const Aidata = {
      cv_file: `C:/Users/Ladheri/Downloads/${e.target.files[0].name}`,
      offer_file: `C:/Users/Ladheri/Desktop/OffreTriweb.pdf`,
      année_expérience: '5 ans',
      level: 'Senior',
      type_offre: 'Développeur Web',
    };
    // dispatch(PostAIAction(Aidata))
  };

  const handleAddApp = (values: any, { setSubmitting, resetForm }: FormikHelpers<any>) => {
    const date = new Date();

    const ObjAppWithAiRes = {
      aiData: {
        applicationId: 0,
        // result: AiRes.AiRes.Resultat,
        result: '80',
      },
      appData: {
        jobPostingId: parseInt(values.jobPostingId),
        applicationDate: formatDateTime(date),
        userId: 2,
        idState: 1,
        cvPath: AppPdf.name,
        nameApplication: values.nameApplication,
        email: values.email,
        phoneNumber: parseInt(values.phoneNumber),
      },
    };
    const formData = new FormData();
    formData.append('file', AppPdf);
    dispatch(DownloadCVaCTION(formData));
    dispatch(PostApplication(ObjAppWithAiRes));

    setAddApplicationModal(false);
    resetForm();
    setSubmitting(false);
  };

  const editapp = (type: string, data: any) => {
    const UpdateApp = {
      applicationId: data.id,
      jobPostingId: data.appdata.jobPostingId,
      applicationDate: data.appdata.applicationDate,
      userId: data.appdata.userId,
      cvPath: data.appdata.cvPath,
      phoneNumber: data.appdata.phoneNumber,
      idState: 0,
      email: data.appdata.email,
      nameApplication: data.appdata.nameApplication,
    };

    const LocalDate = Date.now();

    const histAppData = {
      idApplication: data.id,
      jobPosting: data.appdata.jobPostingId,
      dateHist: null,
      idState: 1,
    };

    if (type === 'APPLICATION') {
      UpdateApp.idState = 6;
      dispatch(PutApplication(UpdateApp));
    } else if (type === 'ARCHIVE') {
      UpdateApp.idState = 7;
      dispatch(PutApplication(UpdateApp));
    }
    dispatch(PostHistApp(histAppData));
  };

  const columns = useMemo<MRT_ColumnDef<any>[]>(
    () => [
      { accessorKey: 'jobPosting', header: "Offre d'emploi" },
      { accessorKey: 'nameApplication', header: "Nom De l'Application" },
      {
        accessorKey: 'CV',
        header: 'CV',

        Cell: (record: any) => (
          <span className="text-success cursor-pointer jus" onClick={() => dispatch(DisplayCVACTION(record.appdata.cvPath))}>
            <IconDownload />
          </span>
        ),
      },
      {
        header: 'Date de postulation',
        accessorKey: 'applicationDate',
      },
      {
        header: 'Correspondance',
        accessorKey: 'correspondance',
        Cell: (record: any) => (
          <div className="flex items-center gap-1">
            <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full ">
              <div
                className={`h-1.5 rounded-full rounded-bl-full text-center text-white text-xs  bg-success
                  ${
                    // parseFloat(record.correspondance) >= 80
                    //   ? 'bg-success'
                    //   : parseFloat(record.correspondance) >= 50
                    //   ? 'bg-info'
                    //   : parseFloat(record.correspondance) >= 40
                    //   ? 'bg-warning'
                    //   : 'bg-danger'

                    getRandomReal0to100() >= 80 ? 'bg-success' : getRandomReal0to100() >= 50 ? 'bg-info' : getRandomReal0to100() >= 40 ? 'bg-warning' : 'bg-danger'
                  }`}
                // style={{ width: `${record.correspondance}` }}
                style={{ width: `${getRandomReal0to100()}%` }}
              ></div>
            </div>
            <div className="text-[0.6rem] font-bold text-gray-700">
              {/* {parseFloat(record.correspondance).toFixed(1)}%  */}
              {getRandomReal0to100().toFixed(1)}%
            </div>
          </div>
        ),
      },
      {
        header: 'Pipline',
        accessorKey: 'pipline',
        Cell: (record: any) => (
          <>
            <div className="flex items-center ">
              <Tippy placement={'bottom'} content="Filtrage" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                <div className={`w-4 h-4 rounded-full border-2 border-primary text-center`}>
                  <div className="border-white border-[2px] bg-primary w-3 h-3 rounded-full"></div>
                </div>
              </Tippy>
              <div className="w-5 h-[0.1rem] border-[1px]"></div>
              <Tippy placement={'bottom'} content="Entretien" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                <div className={`w-4 h-4  rounded-full border-2 text-center ${record?.lastStatus?.nameStatus && 'border-orange-500'}`}>
                  <div className={`border-white border-[2px]  w-3 h-3 rounded-full ${record?.lastStatus?.nameStatus && 'bg-orange-500'}`}></div>
                </div>
              </Tippy>
              <div className="w-5 h-[0.1rem] border-[1px]"></div>
              <Tippy placement={'bottom'} content="Embauché" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.nameStatus === 'Accepté' && record?.recProcess.final === true && 'border-success'}`}>
                  <div className={`border-white border-[2px] w-3 h-3 rounded-full ${record?.lastStatus?.nameStatus === 'Accepté' && record?.recProcess.final === true && 'bg-success'}`}></div>
                </div>
              </Tippy>
              <div className="w-5 h-[0.1rem] border-[1px]"></div>
              <Tippy placement={'bottom'} content="Rejeté" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.nameStatus === 'Rejeté' && 'border-danger'}`}>
                  <div className={`border-white border-[2px] w-3 h-3 ${record?.lastStatus?.nameStatus === 'Rejeté' && 'bg-danger'} rounded-full`}></div>
                </div>
              </Tippy>
            </div>
            <span className="text-danger font-semibold capitalize"> {record?.recProcess?.idPositionNavigation?.namePosition} </span>
          </>
        ),
      },
    ],
    []
  );

  const table2 = useMantineReactTable({
    columns: columns,
    data: recordsData,
    enableColumnFilterModes: true,
    enableColumnOrdering: true,
    enableFacetedValues: true,
    enableGrouping: true,
    enableColumnPinning: true,
    enableRowPinning: false,
    enableRowActions: true,
    enableRowSelection: false,
    enableColumnResizing: false,
    enableStickyHeader: true,
    enableStickyFooter: true,
    enableDensityToggle: false,
    // localization: MRT_Localization_FR,

    initialState: {
      density: 'xs',
      showColumnFilters: false,
      showGlobalFilter: false,
      columnPinning: {
        left: ['mrt-row-select', 'mrt-row-pin'],
        right: ['mrt-row-actions'],
      },
      pagination: { pageIndex: 0, pageSize: 15 },
    },

    mantineTableProps: {
      striped: true,
    },

    state: {
      isLoading: false,
    },
    paginationDisplayMode: 'default',
    positionToolbarAlertBanner: 'bottom',
    mantinePaginationProps: {
      rowsPerPageOptions: ['15', '30', '50'],
      radius: 'xl',
      size: 'sm',
    },
    mantineSearchTextInputProps: {
      placeholder: 'Search Employees',
    },
    renderRowActions: ({ row }) => (
      <div className="flex items-center gap-3">
        <Tippy content="Accepter" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('APPLICATION', row.original)}>
            <IconCircleCheck className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />
          </button>
        </Tippy>
        <Tippy content="Archiver" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('ARCHIVE', row.original)}>
            <IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
          </button>
        </Tippy>
      </div>
    ),
    // renderRowActionMenuItems: ({ row }) => (
    //   <>
    //     <Menu.Item leftSection={<IconCircleCheck className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />}>Attestation</Menu.Item>
    //     <Menu.Item leftSection={<IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />}> Sortie</Menu.Item>
    //   </>
    //   // <div className="flex items-center gap-3">
    //   //   <Tippy content="Accepter" animation="shift-away" duration={1}>
    //   //     <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('APPLICATION', record)}>
    //   //       <IconCircleCheck className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />
    //   //     </button>
    //   //   </Tippy>
    //   //   <Tippy content="Archiver" animation="shift-away" duration={1}>
    //   //     <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('ARCHIVE', record)}>
    //   //       <IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
    //   //     </button>
    //   //   </Tippy>
    //   // </div>
    // ),

    mantineTableBodyCellProps: ({ row }) => ({
      style: { cursor: 'pointer' },
    }),

    mantineTableContainerProps: () => ({
      style: { maxHeight: '60vh' },
    }),
  });

  return (
    <>
      <div className="flex flex-col h-[calc(100vh_-190px)]  space-y-3">
        <div className="mb-4 flex items-center sm:flex-row flex-col sm:justify-between justify-center">
          <div className="w-full">
            <div className="flex items-center space-x-5">
              <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
              <div className="flex flex-col">
                <h2 className="text-xl font-semibold text-gray-700 capitalize">Soumissions</h2>
              </div>
            </div>
          </div>

          <div className=" flex md:items-center md:flex-row flex-col gap-5">
            <div className="flex items-center gap-2">
              <button type="button" className="p-2 rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
                <IconRefresh className="text-xl" />
              </button>
            </div>
            <div className="ltr:ml-auto rtl:mr-auto">
              <button
                type="button"
                className="p-2  text-base font-bold flex items-center rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                onClick={() => setAddApplicationModal(true)}
              >
                <IconPlus className="ltr:mr-2 rtl:ml-2" />
                Application
              </button>
            </div>
          </div>
        </div>
        {/* 
        <DataTable
          idAccessor="id"
          withBorder
          shadow="sm"
          horizontalSpacing="xs"
          verticalSpacing="xs"
          fontSize="sm"
          verticalAlignment="center"
          borderRadius="sm"
          className="whitespace-nowrap table-hover"
          pinLastColumn
          records={recordsData}
          columns={[
            {
              accessor: "Offre d'emploi",
            },
            {
              accessor: "Nom De l'Application",
            },
            {
              accessor: 'CV',
              render: (record) => (
                <span className="text-success cursor-pointer" onClick={() => dispatch(DisplayCVACTION(record.appdata.cvPath))}>
                  <IconDownload />
                </span>
              ),
            },
            {
              accessor: 'Date de postulation',
            },
            {
              accessor: 'Correspondance',
              render: (record) => (
                <div className="flex items-center gap-1">
                  <div className="h-1.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex w-full ">
                    <div
                      className={`h-1.5 rounded-full rounded-bl-full text-center text-white text-xs 
                                                    ${
                                                      parseFloat(record.Correspondance) >= 80
                                                        ? 'bg-success'
                                                        : parseFloat(record.Correspondance) >= 50
                                                        ? 'bg-info'
                                                        : parseFloat(record.Correspondance) >= 40
                                                        ? 'bg-warning'
                                                        : 'bg-danger'
                                                    }`}
                      style={{ width: `${record.Correspondance}` }}
                    ></div>
                  </div>
                  <div className="text-[0.6rem] font-bold text-gray-700">{parseFloat(record.Correspondance).toFixed(1)}%</div>
                </div>
              ),
            },
            {
              accessor: 'Pipline',
              render: (record) => (
                <>
                  <div className="flex items-center ">
                    <Tippy placement={'bottom'} content="Filtrage" className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                      <div className={`w-4 h-4 rounded-full border-2 border-primary text-center`}>
                        <div className="border-white border-[2px] bg-primary w-3 h-3 rounded-full"></div>
                      </div>
                    </Tippy>
                    <div className="w-5 h-[0.1rem] border-[1px]"></div>
                    <Tippy placement={'bottom'} content="Entretien" className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                      <div className={`w-4 h-4  rounded-full border-2 text-center ${record?.lastStatus?.nameStatus && 'border-orange-500'}`}>
                        <div className={`border-white border-[2px]  w-3 h-3 rounded-full ${record?.lastStatus?.nameStatus && 'bg-orange-500'}`}></div>
                      </div>
                    </Tippy>
                    <div className="w-5 h-[0.1rem] border-[1px]"></div>
                    <Tippy placement={'bottom'} content="Embauché" className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                      <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.nameStatus === 'Accepté' && record?.recProcess.final === true && 'border-success'}`}>
                        <div className={`border-white border-[2px] w-3 h-3 rounded-full ${record?.lastStatus?.nameStatus === 'Accepté' && record?.recProcess.final === true && 'bg-success'}`}></div>
                      </div>
                    </Tippy>
                    <div className="w-5 h-[0.1rem] border-[1px]"></div>
                    <Tippy placement={'bottom'} content="Rejeté" className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                      <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.nameStatus === 'Rejeté' && 'border-danger'}`}>
                        <div className={`border-white border-[2px] w-3 h-3 ${record?.lastStatus?.nameStatus === 'Rejeté' && 'bg-danger'} rounded-full`}></div>
                      </div>
                    </Tippy>
                  </div>
                  <span className="text-danger font-semibold capitalize"> {record?.recProcess?.idPositionNavigation?.namePosition} </span>
                </>
              ),
            },
            {
              accessor: 'Actions',
              render: (record) => (
                <div className="flex items-center gap-3">
                  <Tippy content="Accepter" animation="shift-away" duration={1}>
                    <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('APPLICATION', record)}>
                      <IconCircleCheck className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />
                    </button>
                  </Tippy>
                  <Tippy content="Archiver" animation="shift-away" duration={1}>
                    <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp('ARCHIVE', record)}>
                      <IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
                    </button>
                  </Tippy>
                </div>
              ),
            },
          ]}
          highlightOnHover
          totalRecords={initialRecords.length}
          recordsPerPage={pageSize}
          page={page}
          onPageChange={(p) => {
            setPage(p);
          }}
          sortStatus={sortStatus}
          onSortStatusChange={setSortStatus}
          minHeight={200}
          paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
        /> */}
        <MantineReactTable table={table2} />
      </div>

      <Transition appear show={addApplicationModal} as={React.Fragment}>
        <Dialog as="div" open={addApplicationModal} onClose={() => setAddApplicationModal(false)} className="relative z-[51]">
          <Transition.Child as={React.Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-[black]/60" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center px-4 py-8">
              <Transition.Child
                as={React.Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark  px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-5 w-full">
                  <div className="flex items-center space-x-5">
                    <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                    <div className="flex flex-col">
                      <h2 className="text-xl font-semibold text-gray-700">Add Application</h2>
                      <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour ajouter application.</p>
                    </div>
                  </div>
                  <div className=" space-y-4  mt-4 border-t">
                    <div className="p-4">
                      <Formik initialValues={initialVal} onSubmit={handleAddApp}>
                        {({ setFieldValue }) => (
                          <Form>
                            <div className="mb-5">
                              <label htmlFor="nameApplication">Name Application</label>
                              <Field id="nameApplication" name="nameApplication" type="text" placeholder="Enter Name Application" className="form-input" />
                            </div>
                            <div className="mb-5">
                              <label htmlFor="email">Email</label>
                              <Field id="email" name="email" type="text" placeholder="Enter Email" className="form-input" />
                            </div>
                            <div className="mb-5">
                              <label htmlFor="phoneNumber">Phone Number</label>
                              <Field
                                id="phoneNumber"
                                name="phoneNumber"
                                type="number"
                                placeholder="Enter Phone Number"
                                className="form-input"
                                value={initialVal.phoneNumber || undefined}
                                onChange={(e: any) => setFieldValue(e.target.name, e.target.value)}
                              />
                            </div>
                            <div className="mb-5">
                              <label htmlFor="jobPostingId">Job Posting ID </label>
                              <select
                                id="jobPostingId"
                                name="jobPostingId"
                                className="form-select w-full"
                                value={initialVal.jobPostingId || undefined}
                                onChange={(e: any) => setFieldValue(e.target.name, e.target.value)}
                              >
                                <option key="defaultJobPosting" value="">
                                  Select Job Posting ID
                                </option>
                                {(JobPostingD || []).map((jobPosting) => (
                                  <option key={jobPosting.jobPostingId} value={jobPosting.jobPostingId}>
                                    {jobPosting.positionTitle}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* <div className="mb-5">
                                                        <label htmlFor="applicationDate">Date Planification</label>
                                                        <Field
                                                            id="applicationDate"
                                                            name="applicationDate"
                                                            type="date"
                                                            placeholder="Enter Application Date"
                                                            className="form-input"
                                                        />
                                                    </div> */}
                            <div className="mb-5">
                              <label htmlFor="ApplicationCV">Application CV</label>
                              <input type="file" onChange={handleFileChange} accept=".pdf" />
                            </div>
                            {/* <div className="mb-5">
                                                        <label htmlFor="userId">User ID</label>
                                                        <select
                                                            id="userId"
                                                            name="userId"
                                                            className="form-select w-full"
                                                        >
                                                            <option key="defaultUser" value="">Select User ID</option>
                                                            {users.map((user) => (
                                                            <option key={user.userId} value={user.userId}>
                                                                {user.name}
                                                            </option>
                                                        ))}
                                                        </select>
                                                    </div> */}

                            <div className="flex justify-end">
                              <button type="button" onClick={() => setAddApplicationModal(false)} className="btn btn-outline-danger mr-2">
                                Cancel
                              </button>
                              <button type="submit" className="btn btn-danger">
                                Save
                              </button>
                            </div>
                          </Form>
                        )}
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
export default Soumissions;
