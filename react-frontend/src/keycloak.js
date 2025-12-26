import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080",//keycloak server address
  realm: "demo-realm",//keycloak realm name
  clientId: "react-client", // Ensure this exists in Keycloak
});

export default keycloak;
