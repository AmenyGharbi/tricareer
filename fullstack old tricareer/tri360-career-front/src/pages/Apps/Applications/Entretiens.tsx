import React, { useState, Fragment, useEffect, useMemo } from 'react';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { Link } from 'react-router-dom';
import Tippy from '@tippyjs/react';

import IconRefresh from '../../../components/Icon/IconRefresh';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconEye from '../../../components/Icon/IconEye';

import { Stack } from '@mantine/core';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { useRedux } from '../../../hooks';
import { fetchAllRecProcess } from '../../../Redux/actions';
import IconPlayCircle from '../../../components/Icon/IconPlayCircle';
import { RecruitementProcesse } from '../../../helpers';
import { StatusProcess } from '../../../helpers/model/emumConfig/StatusProcess';

const Entretiens = () => {
  const [contactList, setContactList] = useState<any[]>([]);
  const { dispatch, appSelector } = useRedux();
  const { RecProcessData, User } = appSelector((state: any) => ({
    RecProcessData: state.RecProcessCReduce,
    User: state.Auth.user,
  }));

  useEffect(() => {
    dispatch(setPageTitle('Interview'));
    dispatch(fetchAllRecProcess());
  }, []);

  useEffect(() => {}, []);

  useEffect(() => {
    setContactList(RecProcessData.AllRecProcesss.filter((x: any) => x.idStatus == StatusProcess.ENCOURS));
  }, [RecProcessData]);

  useEffect(() => {
    const FiltredData = contactList.filter((x: any) => x.userId === User.userId);
    setInitialRecords(FiltredData);
  }, [contactList]);

  const [initialRecords, setInitialRecords] = useState<any[]>([]);
  const [recordsData, setRecordsData] = useState(initialRecords);

  // const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
  //   columnAccessor: 'id',
  //   direction: 'asc',
  // });

  useEffect(() => {
    setRecordsData(initialRecords);
    console.log(initialRecords);
  }, [initialRecords]);

  const columns = useMemo<MRT_ColumnDef<any>[]>(
    () => [
      {
        accessorFn: (row) => row.idPositionNavigation.namePipline,
        header: "Nom de l'entretien",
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
            <Link to={`/Details2/${row.original.applicationId}/${row.original.recruitementProcessId}`}>
              <IconEye className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
            </Link>
          </button>
        </Tippy>
        <Tippy content="Détail" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60">
            <Link to={`/Sessionentretien/${row.original.applicationId}/${row.original.recruitementProcessId}`}>
              <IconPlayCircle className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
            </Link>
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

      <div className="panel customScrollbar">
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center space-x-5">
            <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold text-gray-700 capitalize">Vos Entretiens</h2>
            </div>
          </div>

          <div className="flex sm:flex-row flex-col sm:items-center gap-3">
            <div className="flex gap-3">
              <Tippy content="Refresh" animation="shift-away">
                <button type="button" className="p-2  text-base font-bold flex items-center rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
                  <IconRefresh className="text-xl" />
                </button>
              </Tippy>
            </div>
          </div>
        </div>

        {/* <DataTable
          idAccessor="recruitementProcessId"
          withBorder
          shadow="sm"
          withColumnBorders
          striped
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
              title: "Nom de l'entretien",
              filter: ({ close }) => <Stack>Filtrage</Stack>,
              accessor: 'idPositionNavigation?.namePosition',
              render: ({ idPositionNavigation }: RecruitementProcesse) => <div>{idPositionNavigation?.namePipline}</div>,
            },

            {
              title: 'Date de planification',
              filter: ({ close }) => <Stack>Filtrage</Stack>,
              accessor: 'datePlanification',
              render: ({ datePlanification }: RecruitementProcesse) => <div>{formatDateTime(datePlanification)}</div>,
            },
            {
              title: "Nom de l'application",
              filter: ({ close }) => <Stack>Filtrage</Stack>,
              accessor: 'application?.nameApplication',
              render: ({ application }: RecruitementProcesse) => <div>{application?.nameApplication}</div>,
            },
            {
              title: "Statut de l'entretien",
              filter: ({ close }) => <Stack>Filtrage</Stack>,
              accessor: 'idStatusNavigation?.nameStatus',
              render: ({ idStatusNavigation }: RecruitementProcesse) => <div>{idStatusNavigation?.nameStatus}</div>,
            },
            {
              accessor: 'Actions',
              render: (record) => (
                <>
                  <div className="flex gap-2">
                    <Link
                      to={`/Details2/${record.applicationId}/${record.recruitementProcessId}`}
                      className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                    >
                      <IconEye className="w-5 h-5 shrink-0 text-info dark:hover:text-info hover:text-info" />
                    </Link>
                    <Link
                      to={`/Sessionentretien/${record.applicationId}/${record.recruitementProcessId}`}
                      className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                    >
                      <IconPlayCircle className="w-5 h-5 shrink-0   text-success dark:hover:text-success hover:text-info  " />
                    </Link>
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
    </div>
  );
};

export default Entretiens;
