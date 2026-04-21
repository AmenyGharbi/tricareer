import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import { useRedux } from '../../../hooks';

import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';

import * as Yup from 'yup';
import IconEdit from '../../../components/Icon/IconEdit';
import IconTrash from '../../../components/Icon/IconTrash';
import { SuccessMsg } from '../../../helpers/model/enum/crud.enum';
import { setPageTitle } from '../../../store/themeConfigSlice';
import ModalRemove from '../../../components/Utils/ModalRemove';
import { MethodeMsg } from '../../../helpers/model/enum/methode.enum';
import { Pipline } from '../../../helpers/model/Pipline';
import { ModalRemoveEnumText } from '../../../helpers/model/enum/modal.remove.enum';
import ModalEdit from '../../../components/Utils/ModalEdit';
import { DeletePipline, fetchPipline, PostPipline, PutPipline } from '../../../Redux/actions';

const Index = () => {
  const { dispatch, appSelector } = useRedux();
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedPipline, setSelectedPipline] = useState<Pipline>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZES = [10, 20, 30, 50, 100];
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [initialRecords, setInitialRecords] = useState([]);
  const [recordsData, setRecordsData] = useState(initialRecords);

  const { msg, error, PiplineData, retourData } = appSelector((state) => ({
    msg: state.PiplineCReduce.msg,
    error: state.PiplineCReduce.error,
    PiplineData: state.PiplineCReduce.piplines,
    retourData: state.PiplineCReduce.retourData,
  }));

  useEffect(() => {
    dispatch(setPageTitle('Gestion Pipline'));
    GetAllPiplinesAction();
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
      GetAllPiplinesAction();
    }
  }, [msg]);
  const GetAllPiplinesAction = () => {
    dispatch(fetchPipline());
  };
  useEffect(() => {
    if (PiplineData.length > 0) {
      setInitialRecords(PiplineData);
    }
  }, [PiplineData]);
  const handleEdit = (Pipline: Pipline) => {
    if (Pipline) {
      setSelectedPipline({
        id: Pipline!.id!,
        namePipline: Pipline!.namePipline, // Map correctly
      });
      setEditModalOpen(true);
    }
  };
  const formConfig = {
    fields: [
      {
        name: 'namePipline',
        label: 'Nom du Pipline',
        type: 'input',
        inputType: 'text',
        component: 'input',
      },
    ],
    validationSchema: {
      namePipline: Yup.string().required('Pipline name is required'),
    },
  };
  const handleOpenModal = (item: Pipline) => {
    setIsModalOpen(true);
    setSelectedPipline(item);
  };
  const handleCloseModal = () => setIsModalOpen(false);
  const handleConfirmAction = () => {
    setIsModalOpen(false);
    dispatch(DeletePipline(selectedPipline?.id!));
  };
  const handleAdd = () => {
    setSelectedPipline({ namePipline: '' });
    setEditModalOpen(true);
  };
  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedPipline(undefined);
  };
  const onSubmitEditModal = (data: any) => {
    if (selectedPipline) {
      if (selectedPipline.id) {
        dispatch(
          PutPipline({
            id: selectedPipline.id,
            namePipline: data.namePipline,
            active: true,
          })
        );
      } else {
        dispatch(
          PostPipline({
            namePipline: data.namePipline,
            active: true,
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
          Ajouter Pipline
        </button>
      </div>

      <DataTable
        idAccessor="id"
        className="whitespace-nowrap table-hover"
        records={recordsData}
        columns={[
          {
            accessor: 'namePipline',
            title: 'Nom du Pipline',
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

      {/* Using ModalEdit for Adding/Editing Pipline */}
      <ModalEdit
        open={isEditModalOpen}
        title={selectedPipline?.id ? '' : ''}
        message={selectedPipline?.id ? 'Modifier les détails du Pipline.' : 'Ajouter un nouveau Pipline.'}
        methode={selectedPipline?.id ? MethodeMsg.METTHODE_EDIT : MethodeMsg.METTHODE_ADD}
        initialValues={selectedPipline}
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
