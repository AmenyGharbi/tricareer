import React, { useState, useEffect, Fragment, useMemo } from 'react';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { Link } from 'react-router-dom';
import Tippy from '@tippyjs/react';

import { setPageTitle } from '../../../store/themeConfigSlice';
import IconArchive from '../../../components/Icon/IconArchive';

import IconRefresh from '../../../components/Icon/IconRefresh';
import IconEye from '../../../components/Icon/IconEye';

import { useRedux } from '../../../hooks';
import { fetchApplication, fetchExaman, fetchPipline, fetchUsersByRole, PutApplication, resetLink } from '../../../Redux/actions';
import { PostHistApp } from '../../../Redux/Histapp/actions';
import IconPlusCircle from '../../../components/Icon/IconPlusCircle';
import { Transition, Dialog } from '@headlessui/react';
import { Button } from '@mantine/core';
import DetailExamen from '../Examan/DetailExaman';
import Select from 'react-select';
import { PostRecProcess } from '../../../Redux/RecProcess/actions';
import CopyToClipboard from 'react-copy-to-clipboard';
import { formatDateTime } from '../../../helpers/api/apiCore';

import sortBy from 'lodash/sortBy';
import { Pipline } from '../../../helpers';
import { StatusProcess } from '../../../helpers/model/emumConfig/StatusProcess';
import { StatusApplication } from '../../../helpers/model/emumConfig/StatusApplication';

interface ApplicationData {
  application: Application;
  recruitementProcesses: RecruitmentProcess;
  status: Status;
  position: Position;
}

interface Application {
  applicationId: number;
  jobPostingId: number | null;
  applicationDate: string | null;
  userId: number | null;
  state: number | null;
  nameApplication: string | null;
  jobPosting: JobPosting | null;
  recruitementProcesses: RecruitmentProcess[];
}

interface JobPosting {
  jobPostingId: number;
  positionTitle: string | null;
  description: string | null;
}

interface User {
  userId: number;
  name: string | null;
  prename: string | null;
  email: string | null;
  password: string | null;
  telephone: string | null;
  adresse: string | null;
  roleId: number | null;
}

interface RecruitmentProcess {
  recruitementProcessId: number;
  datePlanification: string | null;
  applicationId: number | null;
  userId: number | null;
  idPosition: number | null;
  idStatus: number | null;
  examen: any | null;
  note: any | null;
  question: any | null;
  lastUpdateDate: string | null;
  application: Application | null;
  comments: any[];
  idPositionNavigation: any | null;
  idStatusNavigation: any | null;
  timelines: any[];
  user: User | null;
}

interface Status {
  idStatus: number;
  nameStatus: string;
  colorS: string;
  recruitementProcesses: RecruitmentProcess[];
}

interface Position {
  idPosition: number;
  namePosition: string;
  active: any | null;
  recruitementProcesses: RecruitmentProcess[];
}

const Applications = () => {
  const { dispatch, appSelector } = useRedux();

  useEffect(() => {
    dispatch(setPageTitle('Applications'));
  }, [dispatch]);

  const [showPiplineModel, setshowPiplineModel] = useState<boolean>(false);
  const [showgneratedlink, setshowgneratedlink] = useState<boolean>(false);
  const [piplinedata, setpiplinedata] = useState<any[]>([]);
  const [DataExamans, setDataExamans] = useState<any[]>([]);
  const [CurrApp, setCurrApp] = useState<any>();
  const [SessionAppLink, setSessionAppLink] = useState<string>('No Link Generated');
  const [Datausers, setUsers] = useState<any[]>([]);
  const [selectedApplications, setselectedApplications] = useState<any[]>([]);
  const [selectedPosition, setSelectedPosition] = useState<number>(0);
  const [selectedPositionlabel, setSelectedPositionlabel] = useState<any>('Select...');
  const [selectedExaman, setselectedExaman] = useState<number>(0);
  const [selectedExamanlabel, setselectedExamanlabel] = useState<any>('Select...');
  const [selectedUser, setselectedUser] = useState<number | null>(0);
  const [step, setstep] = useState<number | null>(1);
  const [showVisExaman, setshowVisExaman] = useState<boolean>(false);
  const [CurrStatus, setCurrStatus] = useState<any>();
  const [PlanificationDate, setPlanificationDate] = useState<any>('');

  const { Application, Piplines, RecProcess, SessionApp, ExamanData, Users } = appSelector((state: any) => ({
    Application: state.ApplicationCReduce,
    Piplines: state.PiplineCReduce,
    RecProcess: state.RecProcessCReduce,
    ExamanData: state.ExamanCReduce,
    Users: state.UserReducer.usersByRole,
    SessionApp: state.SessionReduce,
  }));

  useEffect(() => {
    if (SessionApp.SessionLink) setSessionAppLink(SessionApp.SessionLink);
  }, [SessionApp]);

  useEffect(() => {
    dispatch(fetchUsersByRole(1002));
    dispatch(fetchPipline());
    dispatch(fetchApplication());
    dispatch(fetchExaman());
  }, []);

  useEffect(() => {
    const newObjetUser = Users.map((item: User) => ({
      value: item.userId,
      label: item.name,
    }));

    setUsers(newObjetUser);
  }, [Users]);

  useEffect(() => {
    const newobjectPipline = Piplines.piplines.map((item: Pipline) => ({
      value: item.id,
      label: item.namePipline,
    }));
    setpiplinedata(newobjectPipline);
  }, [Piplines]);

  useEffect(() => {
    const newobjectExaman = ExamanData.Examans.map((item: any) => ({
      value: item.idExaman,
      label: item.titre,
    }));
    setDataExamans(newobjectExaman);
  }, [ExamanData]);

  useEffect(() => {
    const FiltredData = Application.Applications.filter((x: any) => x.idState === 6);
    setInitialRecords(FiltredData);
  }, [Application]);

  const closeVisMod = (data: boolean) => {
    setshowVisExaman(data);
  };

  const editapp = (data: any) => {
    data.idState = StatusApplication.archive;
    const LocalDate = Date.now();
    const histAppData = {
      idApplication: data.id,
      jobPosting: data.jobPostingId,
      dateHist: null,
      idState: StatusApplication.application,
    };
    dispatch(PutApplication(data));
    dispatch(PostHistApp(histAppData));
  };

  const submitPiplineModel = () => {
    const RecProcessData = {
      datePlanification: PlanificationDate,
      applicationId: CurrApp.applicationId,
      userId: selectedUser,
      idPosition: selectedPosition,
      idStatus: 2,
      note: null,
      question: '',
      remarque: '',
      deadline: null,
      lastUpdateDate: '',
    };

    // examen: selectedExaman,
    // public RecruitementProcess recruitementProcess { get; set; }

    // public int? IdExamen { get; set; }

    let postData = {
      RecruitementProcess: RecProcessData,
      IdExamen: selectedExaman,
    };

    dispatch(PostRecProcess(postData));
    setselectedExaman(0);
    setSelectedPosition(0);
    setselectedUser(null);
    setPlanificationDate('');
    setstep(1);
    setSessionAppLink('No Link Generated');
    setshowPiplineModel(false);
  };
  // RESET
  useEffect(() => {
    setselectedExaman(0);
    setselectedExamanlabel('Select...');
    setSelectedPositionlabel('Select...');
    setSelectedPosition(0);
    setselectedUser(null);
    setstep(1);
    setshowVisExaman(false);
    setSessionAppLink('No Link Generated');
    setshowgneratedlink(false);
    dispatch(resetLink());
  }, [showPiplineModel]);

  // table settings

  const [initialRecords, setInitialRecords] = useState<any[]>([]);
  const [recordsData, setRecordsData] = useState(initialRecords);

  useEffect(() => {
    setRecordsData(initialRecords);
    console.log(initialRecords);
  }, [initialRecords]);

  const columns = useMemo<MRT_ColumnDef<any>[]>(
    () => [
      {
        accessorFn: (row) => row.jobPosting.positionTitle,
        header: "Offre d'emploi",
      },

      {
        header: "Nom De l'Application",
        accessorKey: 'nameApplication',
      },
      {
        header: 'Data De postulation',
        accessorKey: 'applicationDate',
      },
      {
        header: 'Pipline',
        accessorFn: (record: any) => (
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
      {
        accessorFn: (row) => row.lastStatus?.nameStatus,
        header: 'Statuts',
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
        <Tippy content="Détail" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60">
            <Link to={`/Detail/${row.original.applicationId}`}>
              <IconEye className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
            </Link>
          </button>
        </Tippy>
        <Tippy content="Ajouter Entretien" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button
            className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
            onClick={() => {
              setshowPiplineModel(true);
              setCurrApp(row.original), setCurrStatus(row.original.lastStatus?.idStatus);
            }}
          >
            <IconPlusCircle className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />
          </button>
        </Tippy>
        <Tippy content="Archiver" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp(row.original)}>
            <IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
          </button>
        </Tippy>
      </div>
    ),

    mantineTableBodyCellProps: ({ row }) => ({
      style: { cursor: 'pointer' },
    }),

    mantineTableContainerProps: () => ({
      style: { maxHeight: '60vh' },
    }),
  });

  return (
    <div>
      <style>{`
                .status-en-cours {
                    background-color: #007bff;
                    color: white;
                    padding: 0.3em 0.7em;
                    border-radius: 0.35em;
                    box-shadow: 0 2px 4px rgba(0, 123, 255, 0.5);
                    transition: all 0.3s ease;
                }
                
                .status-accepte {
                    background-color: #28a745;
                    color: white;
                    padding: 0.3em 0.7em;
                    border-radius: 0.35em;
                    box-shadow: 0 2px 4px rgba(40, 167, 69, 0.5);
                    transition: all 0.3s ease;
                }
                
                .status-rejecte {
                    background-color: #dc3545;
                    color: white;
                    padding: 0.3em 0.7em;
                    border-radius: 0.35em;
                    box-shadow: 0 2px 4px rgba(220, 53, 69, 0.5);
                    transition: all 0.3s ease;
                }
                
                .status-en-cours:hover,
                .status-accepte:hover,
                .status-rejecte:hover {
                    transform: scale(1.05);
                    box-shadow: 0 4px 8px rgba(0, 123, 255, 0.8);
                }
                
                
                
                
            `}</style>

      <div className="panel mb-5">
        <div className="mb-4 flex items-center sm:flex-row flex-col sm:justify-between justify-center">
          <div className="flex items-center space-x-5">
            <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold text-gray-700 capitalize">Applications</h2>
            </div>
          </div>

          <div className="flex items-center mt-2 flex-wrap sm:justify-start justify-center gap-1">
            <button type="button" className="p-2 rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
              <IconRefresh className="text-xl" />
            </button>
          </div>
        </div>
        {/* <DataTable
          idAccessor={'applicationId'}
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
              title: 'Id',
              accessor: 'applicationId',
              sortable: true,
              hidden: true,
            },
            {
              title: "Offre d'emploi",
              accessor: 'jobPosting?.positionTitle',
              sortable: true,
              render: (record) => <div>{record.jobPosting?.positionTitle}</div>,
            },
            {
              title: "Nom De l'Application",
              accessor: 'nameApplication',
              sortable: true,
              render: (record) => <div>{record.nameApplication}</div>,
            },
            {
              title: 'Data De postulation',
              accessor: 'postulation',
              sortable: true,
              render: (record) => <div>{formatDateTime(record.applicationDate)}</div>,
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
                      <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.idStatus === StatusProcess.ACCEPTER && record?.recProcess.final === true && 'border-success'}`}>
                        <div
                          className={`border-white border-[2px] w-3 h-3 rounded-full ${record?.lastStatus?.idStatus === StatusProcess.ACCEPTER && record?.recProcess.final === true && 'bg-success'}`}
                        ></div>
                      </div>
                    </Tippy>
                    <div className="w-5 h-[0.1rem] border-[1px]"></div>
                    <Tippy placement={'bottom'} content="Rejeté" className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
                      <div className={`w-4 h-4 rounded-full border-2 ${record?.lastStatus?.idStatus === StatusProcess.REJETER && 'border-danger'}`}>
                        <div className={`border-white border-[2px] w-3 h-3 ${record?.lastStatus?.idStatus === StatusProcess.REJETER && 'bg-danger'} rounded-full`}></div>
                      </div>
                    </Tippy>
                  </div>
                  <span className="text-danger font-semibold capitalize"> {record?.recProcess?.idPositionNavigation?.namePosition} </span>
                </>
              ),
              sortable: true,
            },
            {
              title: 'Statuts',
              accessor: 'lastStatus?.nameStatus ',
              sortable: true,
              render: (record) => <div>{record.lastStatus?.nameStatus || 'Accepter'}</div>,
            },

            {
              accessor: '',
              title: 'Actions',
              render: (record) => (
                <div className="flex items-center gap-3">
                  <Tippy content="Détail" animation="shift-away" duration={1}>
                    <button
                      className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                      // onClick={() => showModel("delete", section)}
                    >
                      <Link to={`/Detail/${record.applicationId}`}>
                        <IconEye className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
                      </Link>
                    </button>
                  </Tippy>
                  <Tippy content="Ajouter Entretien" animation="shift-away" duration={1}>
                    <button
                      className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                      onClick={() => {
                        setshowPiplineModel(true);
                        setCurrApp(record), setCurrStatus(record.lastStatus?.idStatus);
                      }}
                    >
                      <IconPlusCircle className="w-5 h-5 shrink-0 text-success dark:hover:text-success hover:text-success " />
                    </button>
                  </Tippy>
                  <Tippy content="Archiver" animation="shift-away" duration={1}>
                    <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => editapp(record)}>
                      <IconArchive className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
                    </button>
                  </Tippy>
                </div>
              ),
            },
          ]}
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
        {recordsData.length > 0 && <MantineReactTable table={table2} />}
      </div>
      <Transition appear show={showPiplineModel} as={Fragment}>
        <Dialog as="div" open={showPiplineModel} onClose={() => setshowPiplineModel(false)}>
          <div id="tabs_modal" className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
            <div className="flex items-center justify-center min-h-screen p-6">
              <Transition.Child
                as={React.Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className={`panel my-8 w-full max-w-5xl rounded-lg border-0 p-0 text-black dark:text-white-dark px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full`}>
                  <div className="flex items-center space-x-5">
                    <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                    <div className="flex flex-col">
                      <h2 className="text-xl font-semibold text-gray-700">Créer un Entretien</h2>
                      <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour planifier un entretien.</p>
                    </div>
                  </div>

                  <div className=" space-y-4  mt-4 border-t">
                    {showVisExaman ? (
                      <>
                        <DetailExamen idExam={selectedExaman} ModVis={true} CloseModel={closeVisMod} nameEx={selectedExamanlabel} />
                      </>
                    ) : (
                      <>
                        {CurrStatus !== 2 ? (
                          <>
                            {step === 1 ? (
                              <>
                                <div className="p-5">
                                  <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                                    Choisir un entretien :
                                  </label>
                                  <Select
                                    defaultValue={[
                                      {
                                        value: selectedPosition,
                                        label: selectedPositionlabel,
                                      },
                                    ]}
                                    options={piplinedata}
                                    isSearchable={false}
                                    onChange={(e) => {
                                      setSelectedPosition(e!.value);
                                      setSelectedPositionlabel(e!.label);
                                    }}
                                    className="block w-full"
                                  />
                                </div>
                                {selectedPosition === 9 && (
                                  <div className="p-5">
                                    <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                                      Choisir un Examan :
                                    </label>
                                    <div className="flex items-center justify-center gap-3">
                                      <Select
                                        defaultValue={[
                                          {
                                            value: selectedExaman,
                                            label: selectedExamanlabel,
                                          },
                                        ]}
                                        options={DataExamans}
                                        isSearchable={false}
                                        onChange={(e) => {
                                          setselectedExaman(e!.value);
                                          setselectedExamanlabel(e!.label);
                                        }}
                                        className="block w-full"
                                      />
                                      {selectedExaman !== 0 && (
                                        <div className="cursor-pointer" onClick={() => setshowVisExaman(true)}>
                                          <IconEye className="w-6 h-6 shrink-0 text-info dark:hover:text-info hover:text-info " />
                                        </div>
                                      )}
                                    </div>
                                    {selectedExaman !== 0 && (
                                      <div>
                                        {/* <button
                                          className="btn btn-outline-success mt-3"
                                          onClick={() => {
                                            dispatch(
                                              PostSession({
                                                examanId: selectedExaman,
                                                applicationId: CurrApp.applicationId,
                                                applicationEmail: 'khaledouni97@gmail.com',
                                              })
                                            );
                                            setshowgneratedlink(true);
                                          }}
                                        >
                                          Generate Session Link
                                        </button> */}
                                        {showgneratedlink && SessionAppLink === 'No Link Generated' && (
                                          <div className="mt-3 max-h-3">
                                            <span className="animate-spin border-4 border-danger border-l-transparent rounded-full w-7 h-7 inline-block align-middle m-auto mb-10"></span>
                                          </div>
                                        )}
                                        {showgneratedlink && SessionAppLink !== 'No Link Generated' && (
                                          <div className="flex mt-3 w-1/2 overflow-hidden">
                                            <input id="dropdownLeft" type="text" value={SessionAppLink} disabled={true} className="form-input text-ellipsis ltr:rounded-r-none rtl:rounded-l-none" />
                                            <div className="dropdown">
                                              <CopyToClipboard
                                                text={SessionAppLink}
                                                onCopy={(text, result) => {
                                                  if (result) {
                                                  }
                                                }}
                                              >
                                                <Button className="bg-success flex justify-center items-center ltr:rounded-r-md rtl:rounded-l-md px-3 font-semibold border ltr:border-l-0 rtl:border-r-0 border-white-light dark:border-[#17263c] cursor-pointer pt-2 pb-2">
                                                  copy
                                                </Button>
                                              </CopyToClipboard>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </>
                            ) : (
                              <>
                                <div className="p-5">
                                  <div className="mb-5">
                                    <label htmlFor="Intervieweur" className="block text-sm font-medium text-gray-700">
                                      Interveweur(s)
                                    </label>
                                    <Select
                                      defaultValue={[
                                        {
                                          value: 0,
                                          label: 'Select...',
                                        },
                                      ]}
                                      options={Datausers}
                                      isSearchable={false}
                                      onChange={(e) => setselectedUser(e!.value)}
                                      className="block w-full"
                                    />
                                  </div>
                                  <div className="mb-5">
                                    <label htmlFor="applicationDate">Date Planification</label>
                                    <input
                                      id="applicationDate"
                                      name="applicationDate"
                                      type="datetime-local"
                                      placeholder="Enter Application Date"
                                      className="form-input"
                                      onChange={(e: any) => {
                                        setPlanificationDate(e.target.value);
                                      }}
                                    />
                                  </div>
                                </div>
                              </>
                            )}
                            {step === 1 ? (
                              <div className="flex justify-end">
                                <button className="btn btn-outline-success shadow-danger" onClick={() => setstep(2)}>
                                  Next
                                </button>
                              </div>
                            ) : (
                              <div className="flex justify-end gap-3">
                                <button type="button" className="btn btn-outline-danger shadow-danger" onClick={() => setshowPiplineModel(false)}>
                                  cancel
                                </button>
                                <button className="btn btn-outline-success shadow-danger" onClick={submitPiplineModel}>
                                  submit
                                </button>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="p-5 text-center">
                            <div className="text-white bg-danger ring-4 ring-danger/30 p-4 rounded-full w-fit mx-auto">
                              <IconRefresh className="w-7 h-7 mx-auto" />
                            </div>
                            <div className="sm:w-3/4 mx-auto mt-5"> You Can't Add Pipline </div>
                            <div className="sm:w-3/4 mx-auto mt-5"> You Have already Pipline not finnished yet </div>

                            <div className="flex justify-center items-center mt-8">
                              <button type="button" className="btn btn-outline-danger" onClick={() => setshowPiplineModel(false)}>
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};

export default Applications;
