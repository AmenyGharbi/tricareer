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

import { ModalRemoveEnumText } from '../../../helpers/model/enum/modal.remove.enum';
import ModalEdit from '../../../components/Utils/ModalEdit';
import { deleteLevel, fetchLevels, postLevel, putLevel } from '../../../Redux/actions';
import { Level } from '../../../helpers';

const Index = () => {
  const { dispatch, appSelector } = useRedux();
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedlevel, setSelectedlevel] = useState<Level>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZES = [10, 20, 30, 50, 100];
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [initialRecords, setInitialRecords] = useState([]);
  const [recordsData, setRecordsData] = useState(initialRecords);

  const { msg, error, levelData, retourData } = appSelector((state) => ({
    msg: state.LevelReducer.msg,
    error: state.LevelReducer.error,
    levelData: state.LevelReducer.levels,
    retourData: state.LevelReducer.retourData,
  }));

  useEffect(() => {
    dispatch(setPageTitle('Gestion Niveau'));
    GetAlllevelsAction();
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
      GetAlllevelsAction();
    }
  }, [msg]);
  const GetAlllevelsAction = () => {
    dispatch(fetchLevels());
  };
  useEffect(() => {
    if (levelData.length > 0) {
      setInitialRecords(levelData);
    }
  }, [levelData]);
  const handleEdit = (level: Level) => {
    if (level) {
      setSelectedlevel({
        id: level!.id!,
        description: level!.description, // Map correctly
      });
      setEditModalOpen(true);
    }
  };
  const formConfig = {
    fields: [
      {
        name: 'description',
        label: 'Nom du Niveau',
        type: 'input',
        inputType: 'text',
        component: 'input',
      },
    ],
    validationSchema: {
      description: Yup.string().required('Niveau name is required'),
    },
  };
  const handleOpenModal = (item: Level) => {
    setIsModalOpen(true);
    setSelectedlevel(item);
  };
  const handleCloseModal = () => setIsModalOpen(false);
  const handleConfirmAction = () => {
    setIsModalOpen(false);
    dispatch(deleteLevel(selectedlevel?.id!));
  };
  const handleAdd = () => {
    setSelectedlevel({ description: '' });
    setEditModalOpen(true);
  };
  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedlevel(undefined);
  };
  const onSubmitEditModal = (data: any) => {
    if (selectedlevel) {
      if (selectedlevel.id) {
        dispatch(
          putLevel({
            id: selectedlevel.id,
            description: data.description,
          })
        );
      } else {
        dispatch(
          postLevel({
            description: data.description,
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
          Ajouter Niveau
        </button>
      </div>

      <DataTable
        idAccessor="id"
        className="whitespace-nowrap table-hover"
        records={recordsData}
        columns={[
          {
            accessor: 'description',
            title: 'Nom du Niveau',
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

      {/* Using ModalEdit for Adding/Editing level */}
      <ModalEdit
        open={isEditModalOpen}
        title={selectedlevel?.id ? '' : ''}
        message={selectedlevel?.id ? 'Modifier les détails du Niveau.' : 'Ajouter un nouveau Niveau.'}
        methode={selectedlevel?.id ? MethodeMsg.METTHODE_EDIT : MethodeMsg.METTHODE_ADD}
        initialValues={selectedlevel}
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
