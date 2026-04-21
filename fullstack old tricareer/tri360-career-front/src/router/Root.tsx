import { Navigate } from 'react-router-dom';
import { useUser } from '../hooks';
// import { RoleEnum } from '../global.var';

const Root = () => {
  const [loggedInUser] = useUser();
  const getRootUrl = () => {
    let url: string = 'analytics';

    // console.log('loggedInUser');
    // console.log(loggedInUser);
    // // if (loggedInUser && loggedInUser.role.description === 'Candidat') {
    // //   url = 'ExamanIdex';
    // // }

    // if (loggedInUser && loggedInUser.roles) {
    //   if (loggedInUser.roles.indexOf(RoleEnum.condidat) !== -1) {
    //     url = 'ExamanIdex';
    //   }
    // }

    return url;
  };

  const url = getRootUrl();

  return <Navigate to={`/${url}`} />;
};

export default Root;
