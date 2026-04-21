import { lazy, Suspense } from 'react';
import Root from './Root';
import { useRoutes } from 'react-router-dom';

import BlankLayout from '../components/Layouts/BlankLayout';
import PrivateRoute from './PrivateRoute';
import Example from '../components/AdvancedTable';
import { RoleEnum } from '../helpers/model/enum/role.enum';

const DefaultLayout = lazy(() => import('../components/Layouts/DefaultLayout'));

const Analytics = lazy(() => import('../pages/Analytics'));
const Mailbox = lazy(() => import('../pages/Apps/Mailbox'));

const Chat = lazy(() => import('../pages/Apps/Chat'));

const Calendar = lazy(() => import('../pages/Apps/Calendar'));

const Maintenence = lazy(() => import('../pages/Pages/Maintenence'));
const LoginBoxed = lazy(() => import('../pages/Authentication/LoginBoxed'));
const RegisterBoxed = lazy(() => import('../pages/Authentication/RegisterBoxed'));
const UnlockBoxed = lazy(() => import('../pages/Authentication/UnlockBox'));
const RecoverIdBoxed = lazy(() => import('../pages/Authentication/RecoverIdBox'));
const LoginCover = lazy(() => import('../pages/Authentication/LoginCover'));
const RegisterCover = lazy(() => import('../pages/Authentication/RegisterCover'));
const RecoverIdCover = lazy(() => import('../pages/Authentication/RecoverIdCover'));
const UnlockCover = lazy(() => import('../pages/Authentication/UnlockCover'));

const SectionManagement = lazy(() => import('../pages/Apps/Manage_Section/index'));
const AddNewQuestion = lazy(() => import('../pages/Apps/Manage_Question/AddNewQuestion'));
const Examan = lazy(() => import('../pages/Apps/Examan/Index'));
const DetailExaman = lazy(() => import('../pages/Apps/Examan/DetailExaman'));
const Soumissions = lazy(() => import('../pages/Apps/Applications/Soumission'));
const Applications = lazy(() => import('../pages/Apps/Applications/Applications'));

const Detail = lazy(() => import('../pages/Apps/DetailApplication/Details'));
const Detail2 = lazy(() => import('../pages/Apps/Applications/Details2'));
const AddInterviews = lazy(() => import('../pages/Apps/Applications/addInterviews'));
const Entretiens = lazy(() => import('../pages/Apps/Applications/Entretiens'));
const ArchiveSoumission = lazy(() => import('../pages/Apps/Archive/ArchiveSoumission'));
const SessionEntretien = lazy(() => import('../pages/Apps/Entretiens/index'));
const SessionCondidat = lazy(() => import('../pages/Apps/SessionCondidat/index'));
const SessionInfo = lazy(() => import('../pages/Apps/Manage_Sessions/index'));
const RolePage = lazy(() => import('../pages/Apps/Role'));
const LevelPage = lazy(() => import('../pages/Apps/Level/index'));
const StatusPage = lazy(() => import('../pages/Apps/Status/index'));
const UserPage = lazy(() => import('../pages/Apps/User/index'));

const Pipline = lazy(() => import('../pages/Apps/Pipline'));

const loading = () => <div className=""></div>;

type LoadComponentProps = {
  component: React.ComponentType;
};

const LoadComponent = ({ component: Component }: LoadComponentProps) => (
  <Suspense fallback={loading()}>
    <Component />
  </Suspense>
);

const AllRoutes = () => {
  return useRoutes([
    { path: '/', element: <Root /> },

    {
      path: '/',
      element: <BlankLayout />,
      children: [
        {
          path: 'auth',
          children: [
            {
              path: '/auth/boxed-signin',
              element: <LoadComponent component={LoginBoxed} />,
            },
            {
              path: '/auth/boxed-signup',
              element: <LoadComponent component={RegisterBoxed} />,
            },
            {
              path: '/auth/boxed-lockscreen',
              element: <LoadComponent component={UnlockBoxed} />,
            },
            {
              path: '/auth/boxed-password-reset',
              element: <LoadComponent component={RecoverIdBoxed} />,
            },
            {
              path: '/auth/cover-login',
              element: <LoadComponent component={LoginCover} />,
            },
            {
              path: '/auth/cover-register',
              element: <LoadComponent component={RegisterCover} />,
            },
            {
              path: '/auth/cover-lockscreen',
              element: <LoadComponent component={UnlockCover} />,
            },
            {
              path: '/auth/cover-password-reset',
              element: <LoadComponent component={RecoverIdCover} />,
            },
          ],
        },
        {
          path: '',
          children: [
            {
              path: '/test/:SessionId',
              element: <LoadComponent component={SessionCondidat} />,
            },
            {
              path: '/SessionEntretien/:id/:RecId',
              element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={SessionEntretien} />,
            },
          ],
        },
      ],
    },

    {
      path: '/apps/todolist',
      element: <Example />,
    },
    {
      path: '/apps/mailbox',
      element: <Mailbox />,
    },
    {
      path: '/apps/chat',
      element: <Chat />,
    },

    {
      // auth protected routes
      path: '/',
      element: <LoadComponent component={DefaultLayout} />,
      children: [
        // {
        //   path: 'analytics',
        //   element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Analytics} />,
        // },
//  exemple  
      {
          path: 'analytics',
          element: <Analytics />,
        },

       // {
         // path: '/Details2/:id/:RecId',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Detail2} />,
        //},
         {
          path: '/Details2/:id/:RecId',
          element: <Detail2 />,
        },
       // {
         // path: 'SectionManagement',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={SectionManagement} />,
        //},
       {
          path: 'SectionManagement',
          element: <SectionManagement />,
        },
        

        //{
          //path: '/Section/AddNewQuestion/:id',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={AddNewQuestion} />,
        //},
{
          path: '/Section/AddNewQuestion/:id',
          element: <AddNewQuestion />,
        },

       // {
         // path: '/Examan',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Examan} />,
        //},
        {
          path: '/Examan',
          element: <Examan />,
        },


       // {
         // path: '/Soumissions',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Soumissions} />,
        //},

        {
          path: '/Soumissions',
          element: <Soumissions />,
        },

        //{
        //  path: '/Applications',
         // element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Applications} />,
       // },
       {
          path: '/Applications',
          element: <Applications />,
        },
       
      // {
        //  path: '/Detail/:id',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Detail} />,
        //},

        {
          path: '/Detail/:id',
          element: <Detail />,
        },

        //{
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Entretiens} />,
          //path: '/entretiens',
        //},

         {
          path: '/entretiens',
          element: <Entretiens/>,
        },
       // {
         // element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={ArchiveSoumission} />,
          //path: '/ArchiveSoumission',
        //},

        {
          path: '/ArchiveSoumission',
          element: <ArchiveSoumission/>,
        },

        //{
          //path: '/SessionInformations',
          //element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={SessionInfo} />,
        //},

        {
          path: '/SessionInformations',
          element: <SessionInfo/>,
        },
      /*  {
          path: '/users',
          element: <PrivateRoute roles={[RoleEnum.ADMIN]} component={UserPage} />,
        },*/

                {
          path: '/users',
          element: <UserPage/>,
        },
       /* {
          path: '/roles',
          element: <PrivateRoute roles={[RoleEnum.ADMIN]} component={RolePage} />,
        },*/
       {
          path: '/roles',
          element: <RolePage/>,
        },

        /*{
          path: '/niveaux',
          element: <PrivateRoute roles={[RoleEnum.ADMIN]} component={LevelPage} />,
        },*/
{
          path: '/niveaux',
          element: <LevelPage/>,
        },

       /* {
          path: '/pipline',
          element: <PrivateRoute roles={[RoleEnum.ADMIN]} component={Pipline} />,
        },*/

        {
          path: '/pipline',
          element: <Pipline/>,
        },

       /* {
          path: '/statusapplications',
          element: <PrivateRoute roles={[RoleEnum.ADMIN]} component={StatusPage} />,
        },*/
{
          path: '/statusapplications',
          element: <StatusPage/>,
        },


       /* {
          path: '/apps/calendar',
          element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.TEAM_LEADER]} component={Calendar} />,
        },*/
{
          path: '/apps/calendar',
          element: <Calendar/>,
        },

      ],
    },

    {
      // auth protected routes
      path: '/',
      element: <PrivateRoute roles={[RoleEnum.ADMIN, RoleEnum.RH, RoleEnum.RH]} component={DefaultLayout} />,
      children: [
        {
          element: <AddInterviews appId={undefined} posId={undefined} emaildata={undefined} idExaman={undefined} />,
          path: '/addInterviews',
        },
        {
          path: '/DetailExaman/:Nameexaman/:idex',
          element: <DetailExaman idExam={undefined} />,
        },
      ],
    },
  ]);
};

export { AllRoutes };
