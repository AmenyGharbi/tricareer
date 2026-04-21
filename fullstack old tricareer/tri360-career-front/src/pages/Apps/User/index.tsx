import { useEffect, useMemo, useState } from 'react';
import { useRedux } from '../../../hooks';
import {
  fetchUsers,
  addUser,
  updateUser,
  deleteUser,
} from '../../../Redux/Users/actions';
import ShowSweetAlert from '../../../components/Utils/ShowSweetAlert';
import IconEdit from '../../../components/Icon/IconEdit';
import IconTrash from '../../../components/Icon/IconTrash';
import * as Yup from 'yup';
import ModalRemove from '../../../components/Utils/ModalRemove';
import ModalEdit from '../../../components/Utils/ModalEdit';
import { MethodeMsg } from '../../../helpers/model/enum/methode.enum';
import { ModalRemoveEnumText } from '../../../helpers/model/enum/modal.remove.enum';
import { SuccessMsg } from '../../../helpers/model/enum/crud.enum';
import { fetchRoles } from '../../../Redux/actions';
import { Role, User } from '../../../helpers';

import {
  MantineReactTable,
  useMantineReactTable,
  MRT_ColumnDef,
} from 'mantine-react-table';

const Index = () => {
  const { dispatch, appSelector } = useRedux();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User>();

  const [recordsData, setRecordsData] = useState<User[]>([]);

  const [formConfig, setFormConfig] = useState<any>({
    fields: [],
    validationSchema: {
      name: Yup.string().required('Champ requis').nullable(),
      prename: Yup.string().required('Champ requis').nullable(),
      email: Yup.string().required('Champ requis').nullable(),
      password: Yup.string().required('Champ requis').nullable(),
      telephone: Yup.string().required('Champ requis').nullable(),
      adresse: Yup.string().required('Champ requis').nullable(),
      roleId: Yup.string().required('Champ requis').nullable(),
    },
  });

  const { users, msg, retourData, listeRoles } = appSelector(
    (state: any) => ({
      users: state.UserReducer.users,
      msg: state.UserReducer.msg,
      retourData: state.UserReducer.retourData,
      listeRoles: state.RoleReducer.roles,
    })
  );

  // ================= FETCH =================
  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchRoles());
  }, []);

  // ================= ALERT =================
  useEffect(() => {
    if (retourData && msg) {
      if (
        msg === SuccessMsg.POST_MSG ||
        msg === SuccessMsg.PUT_MSG
      ) {
        ShowSweetAlert('success', msg);
      }
      dispatch(fetchUsers());
    }
  }, [msg]);

  // ================= DATA =================
  useEffect(() => {
    setRecordsData(users || []);
  }, [users]);

  // ================= ROLES =================
  useEffect(() => {
    if (listeRoles.length > 0) {
      const roles = listeRoles.map((x: Role) => ({
        value: x.roleId,
        label: x.description,
      }));

      setFormConfig((prev: any) => ({
        ...prev,
        fields: [
          { name: 'name', label: 'Nom', type: 'input' },
          { name: 'prename', label: 'Prénom', type: 'input' },
          { name: 'email', label: 'Email', type: 'input' },
          { name: 'password', label: 'Mot de passe', type: 'input' },
          { name: 'telephone', label: 'Téléphone', type: 'input' },
          { name: 'adresse', label: 'Adresse', type: 'input' },
          { name: 'roleId', label: 'Roles', type: 'select', options: roles },
        ],
      }));
    }
  }, [listeRoles]);

  // ================= ACTIONS =================
  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteUser(selectedUser?.userId!));
    setIsModalOpen(false);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedUser({
      userId: undefined,
      name: '',
      prename: '',
      email: '',
      password: '',
      telephone: '',
      adresse: '',
      roleId: undefined,
    });
    setEditModalOpen(true);
  };

  const onSubmitEditModal = (user: any) => {
    if (user.userId) {
      dispatch(updateUser(user));
    } else {
      dispatch(addUser(user));
    }
    setEditModalOpen(false);
  };

  // ================= TABLE =================
  const columns = useMemo<MRT_ColumnDef<User>[]>(
    () => [
      { accessorKey: 'name', header: 'Nom' },
      { accessorKey: 'prename', header: 'Prénom' },
      { accessorKey: 'email', header: 'Email' },
      { accessorKey: 'telephone', header: 'Téléphone' },
      { accessorKey: 'adresse', header: 'Adresse' },
      {
        header: 'Rôle',
        Cell: ({ row }) => row.original.role?.description,
      },
      {
        header: 'Actions',
        Cell: ({ row }) => (
          <div className="flex gap-2">
            <button onClick={() => handleEdit(row.original)}>
              <IconEdit className="w-5 h-5 text-info" />
            </button>
            <button onClick={() => handleDelete(row.original)}>
              <IconTrash className="w-5 h-5 text-danger" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const table = useMantineReactTable({
    columns,
    data: recordsData,
    enableRowActions: false,
    enableSorting: true,
    enablePagination: true,
  });

  // ================= UI =================
  return (
    <div className="panel">
      <div className="mb-4">
        <button className="btn btn-primary" onClick={handleAdd}>
          Ajouter un utilisateur
        </button>
      </div>

      <MantineReactTable table={table} />

      <ModalEdit
        open={isEditModalOpen}
        title=""
        message={
          selectedUser?.userId
            ? 'Modifier utilisateur'
            : 'Ajouter utilisateur'
        }
        methode={
          selectedUser?.userId
            ? MethodeMsg.METTHODE_EDIT
            : MethodeMsg.METTHODE_ADD
        }
        initialValues={selectedUser}
        formConfig={formConfig}
        onSubmit={onSubmitEditModal}
        onClose={() => setEditModalOpen(false)}
      />

      <ModalRemove
        open={isModalOpen}
        title={ModalRemoveEnumText.Confirmation_Titre}
        message={ModalRemoveEnumText.Confirmation_Question}
        onConfirm={handleConfirmDelete}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Index;