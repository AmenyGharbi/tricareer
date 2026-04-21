// import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import EntretiensDetail from './EntretiensDetail';
import EvaluationDetail from './EvaluationDetail';
import { formatDateTime } from '../../../../helpers/api/apiCore';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import 'mantine-react-table/styles.css';
import { MantineReactTable, MRT_ColumnDef, useMantineReactTable } from 'mantine-react-table';
import { Link } from 'react-router-dom';
import Tippy from '@tippyjs/react';
import { useMemo } from 'react';
import IconPlusCircle from '../../../../components/Icon/IconPlusCircle';
import IconArchive from '../../../../components/Icon/IconArchive';
import IconEye from '../../../../components/Icon/IconEye';
import { EnumStatus } from '../../../../helpers/model/enum/btn.text.enum copy';

type EntretiensProps = {
  ProsessList: any;
  application: any;
};

const Entretiens = ({ ProsessList, application }: EntretiensProps) => {
  console.log('Entretiens ProsessList');
  console.log(ProsessList);
  const columns = useMemo<MRT_ColumnDef<any>[]>(
    () => [
      {
        accessorFn: (row) => row.idPositionNavigation.namePipline,
        header: "Nom d'entretien",
        mantineTableHeadCellProps: {
          style: {
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#ef4444',
          },
        },
      },
      {
        accessorFn: (row) => formatDateTime(row.datePlanification),
        header: 'Date Planification',
        mantineTableHeadCellProps: {
          style: {
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#ef4444',
          },
        },
      },

      {
        accessorFn: ({ user }) => <div>{user.name + ' ' + user.prename}</div>,
        header: 'Nom de recruteur',
        mantineTableHeadCellProps: {
          style: {
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#ef4444',
          },
        },
      },

      {
        accessorFn: () => application.nameApplication,
        header: 'Application',
        mantineTableHeadCellProps: {
          style: {
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#ef4444',
          },
        },
      },
      {
        accessorFn: ({ idStatusNavigation }) => idStatusNavigation?.nameStatus,
        header: 'Statut entretien',
        mantineTableHeadCellProps: {
          style: {
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#ef4444',
          },
        },
      },
    ],
    []
  );

  const table2 = useMantineReactTable({
    columns: columns,
    data: ProsessList,
    enableColumnFilterModes: true,
    enableColumnOrdering: true,
    enableFacetedValues: true,
    enableGrouping: true,
    enableColumnPinning: true,
    enableRowPinning: false,
    enableRowActions: false,
    enableRowSelection: false,
    enableColumnResizing: false,
    enableStickyHeader: true,
    enableStickyFooter: true,
    enableDensityToggle: false,
    enableTopToolbar: false,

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

    mantineTableBodyCellProps: ({ row }) => ({
      style: { cursor: 'pointer' },
    }),

    mantineTableContainerProps: () => ({
      style: { maxHeight: '60vh' },
    }),

    renderDetailPanel: ({ row }) => (
      <div className="w-full  space-y-3 p-5">
        {row.original.idStatusNavigation.idStatus === EnumStatus.Accepter ? (
          <EvaluationDetail record={row.original} />
        ) : (
          <h5 className="text-sm font-medium text-[#e95f2b]">l'évaluatuon n'est pas encore achever.</h5>
        )}
        {row.original.idPositionNavigation.id === 9 ? <EntretiensDetail recruitementProcessId={row.original.recruitementProcessId}></EntretiensDetail> : <></>}
      </div>
    ),
  });

  //     titleClassName: string
  // A custom class name for the column title.
  // titleStyle
  // A custom style object for the column title, or a function accepting the current theme and returning a style object.
  // cellsClassName:
  return (
    <div className="pt-5">
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-2">
        <div className="panel lg:col-span-7 rounded-lg overflow-hidden shadow-lg bg-white border border-gray-200">
          <div className="p-5">
            <div className="flex items-center  mb-2">
              <h5 className="font-semibold text-lg text-red-500">Entretiens</h5>
            </div>
            <hr className="mb-2" />
            <div className="mb-2">
              <div className="table-responsive text-gray-800 font-semibold">
                {/* <DataTable
                  idAccessor={'recruitementProcessId'}
                  withBorder
                  shadow="sm"
                  horizontalSpacing="xs"
                  verticalSpacing="xs"
                  fontSize="sm"
                  verticalAlignment="center"
                  borderRadius="sm"
                  className="whitespace-nowrap table-hover"
                  rowExpansion={
                    {
                      // collapseProps: {
                      //   transitionDuration: 500,
                      //   animateOpacity: false,
                      //   transitionTimingFunction: 'ease-out',
                      // },
                      // allowMultiple: false,
                      // content: ({ record }) => (
                      //   <div className="w-full min-h-[100px] space-y-3 px-2 ">
                      //     {record.idStatusNavigation.idStatus === 3 ? (
                      //       <EvaluationDetail record={record} />
                      //     ) : (
                      //       <h5 className="text-sm font-medium text-[#e95f2b]">l'évaluatuon n'est pas encore achever.</h5>
                      //     )}
                      //     {record.idPositionNavigation.id === 9 ? <EntretiensDetail recruitementProcessId={record.recruitementProcessId}></EntretiensDetail> : <></>}
                      //   </div>
                      // ),
                    }
                  }
                  records={ProsessList}
                  columns={[
                    {
                      accessor: 'idPositionNavigation?.namePipline',
                      title: "Nom d'entretien",
                      titleStyle: { font: 'small-caption', fontWeight: 700, color: '#ef4444' },
                      render: ({ idPositionNavigation }: any) => (
                        <div className="flex items-center text-xs font-medium text-gray-600">
                          <div>{idPositionNavigation?.namePipline}</div>
                        </div>
                      ),
                    },
                    {
                      accessor: 'datePlanification',
                      title: 'Date Planification',
                      titleStyle: { font: 'small-caption', fontWeight: 700, color: '#ef4444' },
                      render: ({ datePlanification }: any) => (
                        <div className="flex items-center text-xs font-medium text-gray-600">
                          <div> {formatDateTime(datePlanification)}</div>
                        </div>
                      ),
                    },
                    {
                      accessor: '',
                      title: 'Nom de recruteur',
                      titleStyle: { font: 'small-caption', fontWeight: 700, color: '#ef4444' },
                      render: ({ user }: any) => (
                        <div className="flex items-center text-xs font-medium text-gray-600">
                          <div>{user.name + ' ' + user.prename}</div>
                        </div>
                      ),
                    },
                    {
                      accessor: 'nameApplication',
                      title: 'Application',
                      titleStyle: { font: 'small-caption', fontWeight: 700, color: '#ef4444' },
                      render: () => (
                        <div className="flex items-center text-xs font-medium text-gray-600">
                          <div>{application.nameApplication}</div>
                        </div>
                      ),
                    },
                    {
                      accessor: 'idStatusNavigation?.nameStatus',
                      title: 'Statut entretien',
                      titleStyle: { font: 'small-caption', fontWeight: 700, color: '#ef4444' },
                      render: ({ idStatusNavigation }: any) => (
                        <div className="flex items-center text-xs font-medium text-gray-600">
                          <div>{idStatusNavigation?.nameStatus}</div>
                        </div>
                      ),
                    },
                  ]}
                /> */}
                <MantineReactTable table={table2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Entretiens;
