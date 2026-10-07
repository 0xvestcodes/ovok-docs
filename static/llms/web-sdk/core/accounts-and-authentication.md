# Accounts and authentication

Use this guide to choose an account flow and understand what to configure before you add it to an application. `@ovok/core` provides client methods and typed results; your application provides the screens, navigation, and user feedback.

## Choose a flow

| Goal | SDK method | Guide |
| --- | --- | --- |
| Sign in a patient or practitioner | `login()` | [Sign in](authentication/sign-in.md) |
| Register a patient | `register()` | [Registration](authentication/registration.md) |
| Sign in with Google or Apple | `googleLogin()` or `appleLogin()` | [Social sign-in](authentication/social-sign-in.md) |
| Change or reset a password, or manage sessions | `changePassword()`, `resetPassword()`, `getSessions()`, and related methods | [Passwords and sessions](authentication/passwords-and-sessions.md) |
| Schedule account deletion | `requestDeleteUser()` | [Account deletion](authentication/account-deletion.md) |

The SDK's `register()` method is for patient registration. Practitioner onboarding is configured separately; use the platform's [practitioner registration guide](https://docs.ovok.com/authentication/practitioner-registration) or invitation flow.

## Before you add an account flow

### Confirm the project and tenant

Patient sign-in and registration target a tenant. Practitioner accounts can belong to multiple projects, so the application needs to know which project the practitioner should enter. Review [project setup](https://docs.ovok.com/authentication/project-setup) and keep the tenant code with the matching environment configuration.

### Check the project settings

The project controls which sign-in and registration flows are available. Review the [authentication overview](https://docs.ovok.com/authentication), then confirm the relevant settings:

- [Patient sign-in](https://docs.ovok.com/settings-and-features/settings/patient-login-enabled)
- [Practitioner sign-in](https://docs.ovok.com/settings-and-features/settings/practitioner-login-enabled)
- [Patient registration](https://docs.ovok.com/settings-and-features/settings/patient-registration-enabled)
- [Practitioner registration](https://docs.ovok.com/settings-and-features/settings/practitioner-registration-enabled)

Registration also depends on a project AccessPolicy for new accounts. Read the [AccessPolicy guide](https://docs.ovok.com/access-policies) and the [project setup steps](https://docs.ovok.com/authentication/project-setup#4-give-new-users-an-accesspolicy) before enabling registration.

### Build the application flow around the result

Sign-in may require an additional multi-factor authentication step. Registration can sign a user in immediately. Session and password operations return different outcomes, so handle success, pending steps, and errors in the screen that started the operation. The SDK does not provide a finished login or account-management interface.

### Manage saved accounts

`getSavedAccounts()` returns the accounts available to this client without exposing access or refresh tokens. Use `switchAccount(accountId)` to open a saved account. If its refresh token is refused, the account remains listed with `expired: true` and the previous account is restored; ask the person to sign in again rather than retrying the saved session. If the selected account was activated but its profile could not be refreshed because the device is offline, the switch resolves with that account active and the session offline. A temporary network or server error does not mark the account expired.

`removeAccount(accountId)` ends the selected account's server session before removing it locally. If the server confirms that the session has already ended, the SDK removes the saved account locally. A network or server failure keeps it available so the app can offer a retry. Removing an inactive account restores the previous active account; removing the active account selects only another listed, non-expired account. If there was no active account, removal does not activate one.

`logout()` is different: it always clears the active session and removes that account from this device's saved list, even when the server cannot be reached. In that offline case, the server-side session may remain valid until it expires, but this client no longer has the saved login. See [sign out](authentication/passwords-and-sessions.md#sign-out) for details.

## SDK guides

- [Sign in](authentication/sign-in.md) — patient and practitioner sign-in, tenant selection, and MFA.
- [Registration](authentication/registration.md) — patient self-registration and platform prerequisites.
- [Social sign-in](authentication/social-sign-in.md) — Google and Apple provider results and configuration.
- [Passwords and sessions](authentication/passwords-and-sessions.md) — password changes, recovery, logout, and session revocation.
- [Account deletion](authentication/account-deletion.md) — schedule account deletion and choose how related medical data is handled.

## Official Ovok guides

- [Authentication overview](https://docs.ovok.com/authentication)
- [Project setup](https://docs.ovok.com/authentication/project-setup)
- [Patient sign-in](https://docs.ovok.com/authentication/patient-login)
- [Practitioner sign-in](https://docs.ovok.com/authentication/practitioner-login)
- [Patient registration](https://docs.ovok.com/authentication/patient-registration)
- [Practitioner registration](https://docs.ovok.com/authentication/practitioner-registration)
- [Authentication troubleshooting](https://docs.ovok.com/authentication/troubleshooting)
