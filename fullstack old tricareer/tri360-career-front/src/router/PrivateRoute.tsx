import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useKeycloak } from '@react-keycloak/web';

// helpers
import { APICore } from '../helpers/api/apiCore';

type PrivateRouteProps = {
  component: React.ComponentType<any>;
  roles?: string[];
};

/**
 * PrivateRoute basé sur Keycloak :
 *  1) attend l'init Keycloak
 *  2) si pas authentifié => login Keycloak
 *  3) si roles fournis => check via APICore (rôles API)
 */
const PrivateRoute = ({ component: RouteComponent, roles }: PrivateRouteProps) => {
  const location = useLocation();
  const { keycloak, initialized } = useKeycloak();
  const api = new APICore();

  // 1) tant que Keycloak pas initialisé => rien afficher (ou loader)
  if (!initialized) return null;

  // 2) pas loggé => on redirige vers Keycloak login
  if (!keycloak.authenticated) {
    keycloak.login({
      redirectUri: window.location.origin + location.pathname,
    });
    return null;
  }

  // 3) check roles si route restreinte
  if (roles && roles.length > 0) {
    const user = api.getCurrentUserInfo();
    const userRoles = user.roles || [];

    const hasRole = roles.some((r) => userRoles.includes(r));

    if (!hasRole) {
      // tu peux choisir /home ou /access-denied
      return <Navigate to="/home" replace />;
    }
  }

  // 4) ok => rendre la page
  return <RouteComponent />;
};

export default PrivateRoute;
