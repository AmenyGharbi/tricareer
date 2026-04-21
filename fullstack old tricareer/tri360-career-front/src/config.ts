const config = {
  // API_URL: process.env.REACT_APP_API_URL,
  // API_BK: 'http://localhost:5143',
  // API_BK: "https://localhost:7095",

  // =========================
  // Backend Career API
  // =========================
  API_BK: 'http://localhost:5144',

  // =========================
  // Keycloak SSO (Career Front)
  // =========================
  KC_URL: 'http://localhost:8080',
  KC_REALM: 'Tri360',

  // Client FRONT Career (public / PKCE)
  KC_CLIENT_ID: 'tri360-career-front',

  // Client API Career (bearer-only) = source des rôles
  KC_API_CLIENT_ID: 'tri360-career-api',
};

export default config;
