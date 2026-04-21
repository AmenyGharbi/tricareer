import React, { useEffect, useMemo, useState } from 'react';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { Link } from 'react-router-dom';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';

import IconArchive from '../../../components/Icon/IconArchive';
import IconCircleCheck from '../../../components/Icon/IconCircleCheck';
import IconEye from '../../../components/Icon/IconEye';

import { useRedux } from '../../../hooks';
import { AfetchJobPosting, fetchApplication, PutApplication } from '../../../Redux/actions';
import IconRefresh from '../../../components/Icon/IconRefresh';
import IconListCheck from '../../../components/Icon/IconListCheck';
import IconLayoutGrid from '../../../components/Icon/IconLayoutGrid';
import IconTrashLines from '../../../components/Icon/IconTrashLines';
import Tippy from '@tippyjs/react';
import { watchFetchHistAppByApp } from '../../../Redux/Histapp/saga';
import { fetchHistAppById } from '../../../Redux/Histapp/actions';
import { Stack } from '@mantine/core';
import { formatDateTime } from '../../../helpers/api/apiCore';
import { StatusProcess } from '../../../helpers/model/emumConfig/StatusProcess';

const ArchiveSoumission = () => {
  const { dispatch, appSelector } = useRedux();

  const { Application, hist } = appSelector((state: any) => ({
    Application: state.ApplicationCReduce,
    hist: state.HISTAPPCReduce,
  }));

  const [histappdata, sethistappdata] = useState<any>();
  const [recdata, setrecdata] = useState<any>();

  useEffect(() => {
    sethistappdata(hist.HISTAPPs);
  }, [hist]);

  useEffect(() => {
    if (recdata && histappdata) {
      const UpdateApp = {
        applicationId: recdata.applicationId,
        jobPostingId: recdata.jobPostingId,
        applicationDate: recdata.applicationDate,
        userId: recdata.userId,
        idState: histappdata.idState,
        nameApplication: recdata.nameApplication,
      };
      dispatch(PutApplication(UpdateApp));
    }
  }, [histappdata]);

  useEffect(() => {
    dispatch(fetchApplication());
    dispatch(AfetchJobPosting());
  }, []);

  useEffect(() => {
    // setPage(1);
    const FiltredData = Application.Applications.filter((x: any) => x.idState === 7);
    setInitialRecords(FiltredData);
  }, [Application.Applications]);

  const [selectedApplications, setselectedApplications] = useState<any[]>([]);
  const [view, setView] = useState<string>('list');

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
      { accessorKey: 'nameApplication', header: "Nom De l'Application" },

      {
        header: 'Date de postulation',
        accessorKey: 'applicationDate',
      },

      {
        accessorFn: (row) => (row.idState === 1 ? 'filtrage' : row.idState === 6 ? 'application' : 'archive'),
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
        <Tippy content="Désarchiver" animation="shift-away" duration={1} className="rounded-[5px] bg-dark px-2 py-1 text-white text-[0.8rem]">
          <button
            className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
            onClick={() => {
              // editapp(record);
              console.log(row.original);
              setrecdata(row.original);
              console.log(row.original);
              dispatch(fetchHistAppById(row.original.applicationId));
            }}
          >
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
    <>
      <div className="panel mb-5">
        <div className="mb-4 flex items-center sm:flex-row flex-col sm:justify-between justify-center">
          <div className="flex items-center space-x-5">
            <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold text-gray-700 capitalize">Archives</h2>
            </div>
          </div>

          <div className="flex items-center mt-2 flex-wrap sm:justify-start justify-center gap-1">
            <button type="button" className="p-2 rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
              <IconArchive className="text-xl" />
            </button>
            <button type="button" className="p-2 rounded-md bg-white-light/40 dark:bg-dark/40 text-primary hover:bg-white-light/90 dark:hover:bg-dark/60">
              <IconRefresh className="text-xl" />
            </button>
          </div>
        </div>
        {/* <DataTable
          idAccessor="applicationId"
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
              title: 'Statuts',
              accessor: 'lastStatus?.nameStatus ',
              sortable: true,
              render: (record) => <div>{record.lastStatus?.nameStatus || 'Accepter'}</div>,
            },
            {
              accessor: 'Actions',
              render: (record) => (
                <div className="flex items-center gap-3">
                  <Tippy content="Détail" animation="shift-away" duration={1}>
                    <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60">
                      <Link to={`/Detail/${record.applicationId}`}>
                        <IconEye className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
                      </Link>
                    </button>
                  </Tippy>
                  <Tippy content="Désarchiver" animation="shift-away" duration={1}>
                    <button
                      className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
                      onClick={() => {
                        // editapp(record);
                        console.log(record);
                        setrecdata(record);
                        console.log(record);
                        dispatch(fetchHistAppById(record.applicationId));
                      }}
                    >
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
        {<MantineReactTable table={table2} />}
      </div>
    </>
  );
};
export default ArchiveSoumission;
