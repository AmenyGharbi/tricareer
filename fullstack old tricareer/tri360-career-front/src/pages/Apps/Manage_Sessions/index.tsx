import React, { useState, Fragment, useEffect, useMemo } from 'react';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { Link } from 'react-router-dom';

import IconRefresh from '../../../components/Icon/IconRefresh';
import { useRedux } from '../../../hooks';
import { fetchAllRecProcess, fetchRecProcess, fetchSessions, PostNewSessionForSameRecProcess } from '../../../Redux/actions';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { User, Session, RecruitementProcesse } from '../../../helpers';
import { StatusProcess } from '../../../helpers/model/emumConfig/StatusProcess';
import { IconLinkPlus } from '@tabler/icons-react';
import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';
import { SessionActionMsg } from '../../../Redux/Session/constants';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

const Index = () => {
  const { dispatch, appSelector } = useRedux();

  const [initialRecords, setInitialRecords] = useState<any[]>([]);
  const [recordsData, setRecordsData] = useState(initialRecords);
  const { SessionsData, userConnected, msg, retourData, error, AllRecProcesss } = appSelector((state: any) => ({
    RecProcessData: state.RecProcessCReduce,
    SessionsData: state.SessionReduce.Sessions,
    userConnected: state.Auth.user,
    msg: state.SessionReduce.msg,
    retourData: state.SessionReduce.retourData,
    error: state.SessionReduce.error,
    AllRecProcesss: state.RecProcessCReduce.AllRecProcesss,
  }));

  useEffect(() => {
    GetAllSession();
  }, []);

  const GetAllSession = () => {
    dispatch(fetchSessions());
  };

  useEffect(() => {
    if (error) {
      ShowSweetAlert('error', error);
    }
  }, [error]);
  useEffect(() => {
    if (retourData === true && msg.length > 0) {
      if (msg === SessionActionMsg.POST_NEW_SESSION_FOR_SAME_RECPROCESS_MSG) {
        ShowSweetAlert('success', msg);
      }
      GetAllSession();
    }
  }, [msg]);

  useEffect(() => {
    let jsondatauser: User = userConnected;
    let FiltredData = SessionsData?.filter((s: Session) => s.recruitementProcess?.idStatus === StatusProcess.ENCOURS && s.recruitementProcess.userId === jsondatauser.userId);

    setInitialRecords(FiltredData);
  }, [SessionsData]);

  //-------------------------------------- Table Settings ------------------------------//

  useEffect(() => {
    setRecordsData(initialRecords);
  }, [initialRecords]);

  const AddNewSessionForSameRecProcess = (session: Session) => {
    dispatch(PostNewSessionForSameRecProcess(session));
  };

  const columns = useMemo<MRT_ColumnDef<any>[]>(
    () => [
      {
        accessorFn: ({ expiresAt }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>{formatDateTime(expiresAt)}</div>
          </div>
        ),
        header: 'Date Expiration',
      },
      {
        header: 'Date de planification',
        accessorFn: (row) => formatDateTime(row.datePlanification),
      },

      {
        header: "Nom de l'application",
        accessorFn: ({ application }: RecruitementProcesse) => <div>{application?.nameApplication}</div>,
      },

      {
        accessorFn: (row) => row.idStatusNavigation?.nameStatus,
        header: "Statut de l'entretien",
      },

      {
        title: 'Date Expiration',
        accessor: 'Date de planification',
        render: ({ expiresAt }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>{formatDateTime(expiresAt)}</div>
          </div>
        ),
      },
      {
        title: 'Nom Application',
        accessor: 'recruitementProcess?.application?.nameApplication',
        render: ({ recruitementProcess }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>{recruitementProcess?.application?.nameApplication}</div>
          </div>
        ),
      },
      {
        title: 'Statut Entretien',
        accessor: 'recruitementProcess?.idStatusNavigation.nameStatus',
        render: ({ recruitementProcess }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>{recruitementProcess?.idStatusNavigation.nameStatus}</div>
          </div>
        ),
      },
      {
        title: 'Statut Session',
        accessor: 'sessionState',
        render: ({ sessionState }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>{sessionState === true ? 'Terminer' : 'à faire'}</div>
          </div>
        ),
      },
      {
        title: 'Link Session',
        accessor: 'encryptedSessinId',
        render: ({ encryptedSessinId }: Session) => (
          <div className="flex items-center text-xs font-medium text-gray-600">
            <div>http://localhost:5173/test/{encryptedSessinId}</div>
          </div>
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
        <Tippy content={'Ajouter Session'} animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button
            disabled={row.original.sessionState === false}
            className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60 disabled:bg-gray-200  disabled:opacity-50"
            onClick={() => AddNewSessionForSameRecProcess(row.original)}
          >
            <IconLinkPlus className="w-5 h-5 shrink-0 text-info dark:hover:text-info hover:text-info " />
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
    <>
      <div className="panel customScrollbar">
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center space-x-5">
            <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold text-gray-700 capitalize">Sessions</h2>
            </div>
          </div>

          <div className="flex sm:flex-row flex-col sm:items-center gap-3">
            <div className="flex gap-3">
              <button type="button" className="p-2  text-base font-bold flex items-center rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
                <IconRefresh className="text-xl" />
              </button>
            </div>
          </div>
        </div>
        {/* <DataTable
          idAccessor="sessionId"
          className="whitespace-nowrap table-hover"
          pinLastColumn
          records={recordsData}
          columns={[
            {
              title: 'Date Expiration',
              accessor: 'Date de planification',
              render: ({ expiresAt }: Session) => (
                <div className="flex items-center text-xs font-medium text-gray-600">
                  <div>{formatDateTime(expiresAt)}</div>
                </div>
              ),
            },
            {
              title: 'Nom Application',
              accessor: 'recruitementProcess?.application?.nameApplication',
              render: ({ recruitementProcess }: Session) => (
                <div className="flex items-center text-xs font-medium text-gray-600">
                  <div>{recruitementProcess?.application?.nameApplication}</div>
                </div>
              ),
            },
            {
              title: 'Statut Entretien',
              accessor: 'recruitementProcess?.idStatusNavigation.nameStatus',
              render: ({ recruitementProcess }: Session) => (
                <div className="flex items-center text-xs font-medium text-gray-600">
                  <div>{recruitementProcess?.idStatusNavigation.nameStatus}</div>
                </div>
              ),
            },
            {
              title: 'Statut Session',
              accessor: 'sessionState',
              render: ({ sessionState }: Session) => (
                <div className="flex items-center text-xs font-medium text-gray-600">
                  <div>{sessionState === true ? 'Terminer' : 'à faire'}</div>
                </div>
              ),
            },
            {
              title: 'Link Session',
              accessor: 'encryptedSessinId',
              render: ({ encryptedSessinId }: Session) => (
                <div className="flex items-center text-xs font-medium text-gray-600">
                  <div>http://localhost:5173/test/{encryptedSessinId}</div>
                </div>
              ),
            },
            {
              accessor: 'Actions',
              render: (record) => (
                <>
                  <div className="flex items-center gap-3">
                    <Tippy content={'Ajouter Session'}>
                      <button
                        disabled={record.sessionState === false}
                        className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60 disabled:bg-gray-200  disabled:opacity-50"
                        onClick={() => AddNewSessionForSameRecProcess(record)}
                      >
                        <IconLinkPlus className="w-5 h-5 shrink-0 text-info dark:hover:text-info hover:text-info " />
                      </button>
                    </Tippy>
                  </div>
                </>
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
    </>
  );
};
export default Index;
