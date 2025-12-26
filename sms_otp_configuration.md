# SMS OTP (OTP to Phone) Setup Guide

Unlike App-based MFA (TOTP), SMS OTP is **not** included in Keycloak by default because it requires an external SMS Gateway (to actually send the texts).

To implement this, you generally need three things:
1. **An SMS Provider** (e.g., Twilio, Amazon SNS, or Vonage).
2. **A Keycloak Extension** (Keycloak does not have a native "SMS" button).
3. **Configuration** of the Authentication Flow.

---

## 1. Choosing an SMS Provider
You must create an account with a provider. Most developers use **Twilio** for testing.
- You will get an **Account SID**, **Auth Token**, and a **Twilio Phone Number**.

## 2. Installing an Extension (The Most Common Way)
Since Keycloak doesn't have a built-in SMS sender, the standard practice is to use an open-source extension like:
- **[keycloak-phone-authenticator](https://github.com/m-posolda/keycloak-phone-authenticator)**
- **[keycloak-sms-provider](https://github.com/nokia/keycloak-sms-authenticator)**

### How to Install an Extension:
1. Download the `.jar` file of the extension.
2. Put the `.jar` file into the `/opt/keycloak/providers` directory in your Docker container.
3. Update your `docker-compose.yml`:
   ```yaml
   volumes:
     - ./providers:/opt/keycloak/providers
   ```
4. Restart your Keycloak container.

---

## 3. Configuring the Authentication Flow
Once the extension is installed:
1. Go to **Authentication** -> **Flows**.
2. Duplicate the **Browser** flow.
3. Add a new step to your flow: **"SMS Authentication"** (this will appear after the JAR is installed).
4. Set it to **Required**.
5. Go to **Realm Settings** -> **Email** (or a custom SMS tab created by the extension) and enter your Twilio credentials.

---

## 4. Why is this harder than TOTP?
- **Cost**: SMS providers charge money for every text sent.
- **Complexity**: You have to manage a JAR file (extension).
- **Security**: SMS is actually *less* secure than TOTP apps because of "SIM Swapping" attacks.

---

## Recommendation for Testing
If you are just learning, I highly recommend using **TOTP (Google Authenticator)** first because it is free and works instantly. If you need SMS for a real business product, let me know and I can help you find a specific JAR extension to match your Keycloak version!
