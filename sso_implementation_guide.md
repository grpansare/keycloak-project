# Keycloak SSO Implementation Guide

This guide documents the steps taken to implement Single Sign-On (SSO) between two React applications using Keycloak.

## Architecture Overview
- **Identity Provider**: Keycloak (`localhost:8080`)
- **App 1 (Portal)**: `localhost:5173` (Client: `react-client`)
- **App 2 (Analytics)**: `localhost:5174` (Client: `analytics-client`)

---

## Step 1: Keycloak Configuration
1.  Log into Keycloak Admin Console.
2.  Create a new client: `analytics-client`.
3.  Set **Root URL** to `http://localhost:5174`.
4.  Set **Valid Redirect URIs** to `http://localhost:5174/*`.
5.  Set **Web Origins** to `*`.

## Step 2: Project Initialization
Created a new React project using Vite:
```bash
npx create-vite@latest analytics-frontend --template react
cd analytics-frontend
npm install keycloak-js axios
```

## Step 3: Keycloak Integration Code

### `analytics-frontend/src/keycloak.js`
```javascript
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080",
  realm: "demo-realm",
  clientId: "analytics-client",
});

export default keycloak;
```

### `analytics-frontend/public/silent-check-sso.html`
Used for invisible background session checking:
```html
<html><body><script>
  parent.postMessage(location.href, location.origin);
</script></body></html>
```

## Step 4: UI Implementation
Configured `App.jsx` to use `onLoad: 'check-sso'` which allows the app to detect if a user is already logged into Keycloak from another application.

## Step 5: Dockerization
Added a `Dockerfile` to `analytics-frontend` and updated `docker-compose.yml`:

```yaml
  analytics-frontend:
    build:
      context: ./analytics-frontend
    container_name: analytics-frontend
    ports:
      - "5174:80"
    depends_on:
      - app-backend
```

---

## Verification (The SSO Test)
1.  Log into `http://localhost:5173`.
2.  Open `http://localhost:5174` in a new tab.
3.  Observe that you are already logged in.
4.  Logout from either app and verify you are logged out from both (Single Log Out).
