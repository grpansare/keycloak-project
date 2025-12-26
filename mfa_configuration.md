# Multi-Factor Authentication (MFA) Setup Guide

This guide explains how to enable Multi-Factor Authentication (MFA/2FA) in your Keycloak project using TOTP (Time-based One-Time Password) apps like Google Authenticator or Microsoft Authenticator.

## 1. Enable MFA for All Users (Global)

1. Log into the **Keycloak Admin Console**.
2. Select your realm (e.g., `demo-realm`).
3. Go to **Authentication** in the left sidebar.
4. Click on the **Flows** tab.
5. Find the **Browser** flow and click on its name.
6. Look for the **Browser - Conditional OTP** section:
   - Change the requirement from `Optional` or `Disabled` to **`Required`**.
   - *Note: In newer versions of Keycloak, you might need to "Duplicate" the default flow to make changes.*

## 2. Setting Up "Required Actions"

Before users can use MFA, they must configure it.
1. Go to **Authentication** -> **Required Actions** tab.
2. Ensure **Configure OTP** is **Enabled**.
3. If you want every user to set up MFA immediately on their next login, check the **Default Action** box for **Configure OTP**.

---

## 3. UI Check (User Experience)

1. Go to your React app and click **Login**.
2. Enter your username and password.
3. Keycloak will now display a **QR Code**.
4. Open an app like **Google Authenticator** on your phone and scan the code.
5. Enter the 6-digit code shown on your phone into Keycloak to complete the setup.

---

## 4. Configuring OTP Policy (Optional)

You can customize the OTP settings (e.g., length of the code, hashing algorithm).
1. Go to **Authentication** -> **OTP Policy** tab.
2. Common settings:
   - **OTP Type**: Time Based (Recommended)
   - **Number of Digits**: 6 (Standard)
   - **OTP Token Period**: 30 (seconds)

---

## 5. Security & Recovery

- **Manual Enrollment**: Admins can force a specific user to reset their MFA by going to **Users** -> (Select User) -> **Authentication** tab -> **Required User Actions** and adding **Configure OTP**.
- **Backup Codes**: For higher security, you can also look into the **Recovery Codes** action in Keycloak.
