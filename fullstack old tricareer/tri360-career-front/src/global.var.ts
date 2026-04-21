import { string } from 'yup';
import { RoleEnum } from './helpers/model/enum/role.enum';

export type RoutesPropsMenu = {
  id: string;
  label: string;
  link: string;
  roles?: string[];
  items?: ItemsRoutesPropsMenu[];
  type: string;
};

export type ItemsRoutesPropsMenu = {
  id: string;
  label: string;
  link: string;
  roles?: string[];
};

export const ListeRoutePrived: RoutesPropsMenu[] = [
  {
    id: 'analytics',
    label: 'Tableau de bord',
    link: '/analytics',
    roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
    type: 'link',
  },
  {
    id: 'G.applicayion',
    label: 'Gestion Appication',
    link: '',
    roles: [RoleEnum.ADMIN, RoleEnum.RH],
    type: 'menu',
    items: [
      {
        id: 'Soumissions',
        label: 'Soumissions',
        link: '/Soumissions',
        roles: [RoleEnum.ADMIN, RoleEnum.RH],
      },
      {
        id: 'Applications',
        label: 'Applications',
        link: '/Applications',
        roles: [RoleEnum.ADMIN, RoleEnum.RH],
      },
      {
        id: 'ArchiveSoumission',
        label: 'Archive',
        link: '/ArchiveSoumission',
        roles: [RoleEnum.ADMIN, RoleEnum.RH],
      },
    ],
  },
  {
    id: 'entretiens',
    label: 'Entretiens',
    link: '/entretiens',
    roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
    type: 'link',
  },
  {
    id: 'G.Test',
    label: 'Gestion des évaluations',
    link: '',
    roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
    type: 'menu',
    items: [
      {
        id: 'SectionManagement',
        label: 'Section',
        link: '/SectionManagement',
        roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
      },
      {
        id: 'Examan',
        label: 'Examan',
        link: '/Examan',
        roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
      },
    ],
  },
  {
    id: 'SessionInformations',
    label: 'Session',
    link: '/SessionInformations',
    roles: [RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER],
    type: 'link',
  },
  {
    id: 'parametres',
    label: 'Paramètres',
    link: '',
    roles: [RoleEnum.ADMIN],
    type: 'menu',
    items: [
      {
        id: 'users',
        label: 'Utilisateurs',
        link: '/users',
        roles: [RoleEnum.ADMIN],
      },
      {
        id: 'roles',
        label: 'Roles',
        link: '/roles',
        roles: [RoleEnum.ADMIN],
      },
      {
        id: 'niveaux',
        label: 'Niveaux',
        link: '/niveaux',
        roles: [RoleEnum.ADMIN],
      },
      {
        id: 'pipline',
        label: 'Pipline',
        link: '/pipline',
        roles: [RoleEnum.ADMIN],
      },
      {
        id: 'statusapplications',
        label: 'Status Applications',
        link: '/statusapplications',
        roles: [RoleEnum.ADMIN],
      },
    ],
  },
];
