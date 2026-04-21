import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useRedux } from '../../../hooks';
import { fetchStatuses, putStatus, deleteStatus, postStatus } from '../../../Redux/Status/actions';
import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';
import * as Yup from 'yup';
import IconEdit from '../../../components/Icon/IconEdit';
import IconTrash from '../../../components/Icon/IconTrash';
import { SuccessMsg } from '../../../helpers/model/enum/crud.enum';
import { setPageTitle } from '../../../store/themeConfigSlice';
import ModalRemove from '../../../components/Utils/ModalRemove';
import { MethodeMsg } from '../../../helpers/model/enum/methode.enum';
import { Status } from '../../../helpers/model/Status';
import { ModalRemoveEnumText } from '../../../helpers/model/enum/modal.remove.enum';
import ModalEdit from '../../../components/Utils/ModalEdit';

const Index = () => {
  const { dispatch, appSelector } = useRedux();
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<Status>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZES = [10, 20, 30, 50, 100];
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [initialRecords, setInitialRecords] = useState([]);
  const [recordsData, setRecordsData] = useState(initialRecords);

  const { msg, error, StatusData, retourData } = appSelector((state) => ({
    msg: state.StatusReducer.msg,
    error: state.StatusReducer.error,
    StatusData: state.StatusReducer.statuses,
    retourData: state.StatusReducer.retourData,
  }));

  useEffect(() => {
    dispatch(setPageTitle('Gestion Statuss'));
    GetAllStatussAction();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [pageSize]);

  useEffect(() => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize;
    setRecordsData([...initialRecords.slice(from, to)]);
  }, [page, pageSize, initialRecords]);

  useEffect(() => {
    if (error) {
      ShowSweetAlert('error', error);
    }
  }, [error]);
  useEffect(() => {
    if (retourData === true && msg.length > 0) {
      if (msg === SuccessMsg.POST_MSG || msg === SuccessMsg.PUT_MSG) {
        ShowSweetAlert('success', msg);
      }
      if (msg === SuccessMsg.DELETE_MSG && recordsData.length === 1) {
        setPage(1);
      }
      GetAllStatussAction();
    }
  }, [msg]);
  const GetAllStatussAction = () => {
    dispatch(fetchStatuses());
  };
  useEffect(() => {
    if (StatusData) {
      setInitialRecords(StatusData);
    }
  }, [StatusData]);
  const handleEdit = (Status: Status) => {
    if (Status) {
      setSelectedStatus({
        idStatus: Status!.idStatus!,
        nameStatus: Status!.nameStatus, // Map correctly
        colorS: Status!.colorS,
      });
      setEditModalOpen(true);
    }
  };
  const formConfig = {
    fields: [
      {
        name: 'nameStatus',
        label: 'Nom du status',
        type: 'input',
        inputType: 'text',
        component: 'input',
      },
      {
        name: 'colorS',
        label: 'Couleur',
        type: 'input',
        inputType: 'color',
        component: 'input',
      },
    ],
    validationSchema: {
      nameStatus: Yup.string().required('status name is required'),
      colorS: Yup.string().required('couleur name is required'),
    },
  };
  const handleOpenModal = (item: Status) => {
    setIsModalOpen(true);
    setSelectedStatus(item);
  };
  const handleCloseModal = () => setIsModalOpen(false);
  const handleConfirmAction = () => {
    setIsModalOpen(false);
    dispatch(deleteStatus(selectedStatus?.idStatus!));
  };
  const handleAdd = () => {
    setSelectedStatus({ nameStatus: '', colorS: '' });
    setEditModalOpen(true);
  };
  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedStatus(undefined);
  };
  const onSubmitEditModal = (data: any) => {
    if (selectedStatus) {
      if (selectedStatus.idStatus) {
        dispatch(
          putStatus({
            idStatus: selectedStatus.idStatus,
            nameStatus: data.nameStatus,
            colorS: data.colorS,
          })
        );
      } else {
        dispatch(
          postStatus({
            nameStatus: data.nameStatus,
            colorS: data.colorS,
          })
        );
      }
      closeEditModal();
    }
  };

  return (
    <div className="panel customScrollbar">
      <div className="mb-4">
        <button className="btn btn-primary" onClick={handleAdd}>
          Ajouter status
        </button>
      </div>

      <DataTable
        idAccessor="idStatus"
        className="whitespace-nowrap table-hover"
        records={recordsData}
        columns={[
          {
            accessor: 'nameStatus',
            title: 'Nom du Statut',
          },
          {
            accessor: 'colorS',
            title: 'Couleur',
            render: ({ colorS }) => (
              <div className="w-4/5 min-w-[100px] h-2.5 bg-[#ebedf2] dark:bg-dark/40 rounded-full flex">
                <div className={`h-2.5 rounded-full rounded-bl-full text-center text-white text-xs  `} style={{ width: `${100}%`, backgroundColor: colorS }}></div>
              </div>
            ),
          },

          {
            accessor: 'Actions',
            render: (record) => (
              <div className="flex items-center gap-3">
                <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => handleEdit(record)}>
                  <IconEdit className="w-5 h-5shrink-0 text-info dark:hover:text-info hover:text-info " />
                </button>
                <button className="p-1 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60" onClick={() => handleOpenModal(record)}>
                  <IconTrash className="w-5 h-5 shrink-0 text-danger dark:hover:text-danger hover:text-danger " />
                </button>
              </div>
            ),
          },
        ]}
        totalRecords={initialRecords.length}
        recordsPerPage={pageSize}
        page={page}
        onPageChange={(p) => setPage(p)}
        recordsPerPageOptions={PAGE_SIZES}
        onRecordsPerPageChange={setPageSize}
        minHeight={200}
        paginationText={({ from, to, totalRecords }) => `Showing  ${from} to ${to} of ${totalRecords} entries`}
      />

      {/* Using ModalEdit for Adding/Editing Status */}
      <ModalEdit
        open={isEditModalOpen}
        title={selectedStatus?.idStatus ? '' : ''}
        message={selectedStatus?.idStatus ? 'Modifier les détails du status.' : 'Ajouter un nouveau status.'}
        methode={selectedStatus?.idStatus ? MethodeMsg.METTHODE_EDIT : MethodeMsg.METTHODE_ADD}
        initialValues={selectedStatus}
        formConfig={formConfig}
        onSubmit={onSubmitEditModal}
        onClose={closeEditModal}
      />

      <ModalRemove
        open={isModalOpen}
        openSucess={false}
        title={ModalRemoveEnumText.Confirmation_Titre}
        message={ModalRemoveEnumText.Confirmation_Question}
        onConfirm={handleConfirmAction}
        onClose={handleCloseModal}
      />
      {msg === SuccessMsg.DELETE_MSG && <ModalRemove open={isModalOpen} title="" openSucess={true} message={msg} onConfirm={handleConfirmAction} onClose={handleCloseModal} />}
    </div>
  );
};

export default Index;
