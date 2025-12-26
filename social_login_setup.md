# Social Login Setup Guide (Keycloak)

This guide documents the steps to enable Social Login (GitHub/Google) in your Keycloak project.

## 1. GitHub Integration

### Step A: Register App on GitHub
1. Go to **GitHub Settings** -> **Developer Settings** -> **OAuth Apps** -> **New OAuth App**.
2. **Application Name**: `Keycloak Login System`
3. **Homepage URL**: `http://localhost:5173` (Your React App)
4. **Authorization callback URL**:
   `http://localhost:8080/realms/demo-realm/broker/github/endpoint`
   > [!IMPORTANT]
   > Replace `demo-realm` if your realm name is different.
5. Click **Register Application**.
6. Generate and copy the **Client Secret**.

### Step B: Configure Keycloak
1. Open Keycloak Admin Console -> **Identity Providers**.
2. Select **GitHub**.
3. Paste **Client ID** and **Client Secret**.
4. Click **Add**.

---

## 2. Google Integration

### Step A: Register App on Google Cloud
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create/Select a Project -> **APIs & Services** -> **Credentials**.
3. Click **Create Credentials** -> **OAuth client ID**.
4. **Application type**: Web application.
5. **Authorized redirect URIs**:
   `http://localhost:8080/realms/demo-realm/broker/google/endpoint`
6. Copy **Client ID** and **Client Secret**.

### Step B: Configure Keycloak
1. Open Keycloak Admin Console -> **Identity Providers**.
2. Select **Google**.
3. Paste **Client ID** and **Client Secret**.
4. Click **Add**.

---

## 3. UI Check
1. Go to your React app.
2. Click **Login**.
3. You should now see "GitHub" and "Google" buttons alongside the login form.

---

## Troubleshooting "redirect_uri" Error
If you see the error: `"The redirect_uri is not associated with this application"`:
- Double-check the **Authorization callback URL** in GitHub/Google.
- It must match the Keycloak endpoint exactly.
- Ensure no trailing slashes or spaces.
