import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';

// Perfect Scrollbar
import 'react-perfect-scrollbar/dist/css/styles.css';

// Tailwind css
import './tailwind.css';

// i18n (needs to be bundled)
import './i18n';

// Redux
import { Provider } from 'react-redux';
import store from './Redux/store';

// Mantine
import { MantineProvider } from '@mantine/core';

// ❌ Keycloak (désactivé)
// import { ReactKeycloakProvider } from '@react-keycloak/web';
// import { keycloak } from './helpers/api/apiCore';

// App
import App from './App';

// ❌ Options Keycloak désactivées
// const keycloakInitOptions = {
//   onLoad: 'login-required',
//   pkceMethod: 'S256',
//   checkLoginIframe: false,
//   silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
// };

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Suspense>
      {/* ❌ Keycloak Provider désactivé */}
      {/* 
      <ReactKeycloakProvider authClient={keycloak} initOptions={keycloakInitOptions}>
      */}
        <Provider store={store}>
          <MantineProvider>
            <App />
          </MantineProvider>
        </Provider>
      {/* </ReactKeycloakProvider> */}
    </Suspense>
  </React.StrictMode>
);