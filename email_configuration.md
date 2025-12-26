# Keycloak Email Configuration Guide

This guide explains how to configure an SMTP server in Keycloak to enable features like "Forgot Password," email verification, and security alerts.

## 1. SMTP Server Setup

1. Log into the **Keycloak Admin Console**.
2. Select your realm (e.g., `demo-realm`).
3. Go to **Realm Settings** in the left sidebar.
4. Click on the **Email** tab.

### SMTP Connection Settings
- **Host**: Your SMTP server address (e.g., `smtp.gmail.com` or `smtp.mailtrap.io`).
- **Port**: Usually `587` (TLS) or `465` (SSL).
- **From**: The email address users will see in the "From" field.
- **From Display Name**: (Optional) Friendly name like `Login System Support`.
- **Reply To**: (Optional) Default reply-to address.

### Security and Authentication
1. **Enable SSL**: Only if using port 465.
2. **Enable StartTLS**: Recommended for port 587.
3. **Authentication**: Enable this.
   - **Username**: Your email address or SMTP username.
   - **Password**: Your SMTP password or **App Password** (if using Gmail).

## 2. Testing the Configuration
1. Click the **Test connection** button at the bottom of the page.
2. If it fails, check your firewall settings and ensure your SMTP provider allows connections from your IP.
3. **Gmail Users**: You must use an "App Password" if 2FA is enabled.

---

## 3. Keycloak Email Features

Once email is configured, you can enable these features:

### A. Forgot Password
1. Go to **Realm Settings** -> **Login**.
2. Toggle **Forgot password** to **On**.
3. Now the "Forgot Password" link will appear on your login page.

### B. Email Verification
1. Go to **Authentication** -> **Required Actions**.
2. Ensure **Verify Email** is enabled.
3. To force it for new users: Go to **Authentication** -> **Flows** -> **Registration** and set **Verify Email** to "Required".

### C. Security Alerts
Keycloak will automatically email users for suspicious events (e.g., login from a new device) if configured in the **Events** tab.

---

## 4. Development Tools (Recommended)
If you don't want to use a real email account for testing, use:
- [Mailtrap](https://mailtrap.io/): A fake SMTP server for development.
- [MailHog](https://github.com/mailhog/MailHog): A local tool often run in Docker.
