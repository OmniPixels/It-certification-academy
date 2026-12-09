## Learning objectives

By the end of this lesson you should be able to:

- Describe the authentication methods available in Microsoft Entra ID.
- Describe multifactor authentication (MFA) and security defaults.
- Compare passwordless options: Windows Hello for Business, Microsoft Authenticator, FIDO2 keys and passkeys, and certificate-based authentication.
- Describe password protection and self-service password reset.

## Why authentication methods matter

Passwords alone are the weakest common way to sign in. They are guessed, reused, phished, and leaked in breaches. Microsoft Entra ID supports a range of methods so organizations can move toward stronger, easier sign-in. The general direction is: **password only** (weakest) → **password plus MFA** (better) → **passwordless and phishing-resistant** (best).

![A diagram ranks authentication methods from weakest to strongest. Password only is marked bad. Password plus MFA using SMS or voice is good. Password plus Microsoft Authenticator push or a hardware token is better. Passwordless methods are best: Windows Hello for Business, Microsoft Authenticator passwordless sign-in, FIDO2 security keys and passkeys, and certificate-based authentication. A side panel shows MFA combining something you know, something you have, and something you are. Another panel shows password protection blocking banned passwords and self-service password reset letting users reset passwords after verifying with registered methods.](/graphics/sc/entra-sign-in.svg)

## Authentication methods in Entra ID

- **Passwords:** still the most common primary method. Strengthened by password protection and MFA.
- **Phone (SMS or voice call):** can be used as a primary method with SMS-based sign-in, or more commonly as a second factor. SMS is less secure than app-based methods because it can be intercepted.
- **OATH tokens:** time-based one-time passcodes from software (authenticator apps) or hardware tokens.
- **Microsoft Authenticator app:** push notifications to approve sign-ins (with **number matching** to resist fatigue attacks), one-time codes, or fully **passwordless** phone sign-in.
- **Windows Hello for Business:** replaces passwords on Windows devices with a PIN or biometric (face or fingerprint) tied to the device, using a key pair.
- **FIDO2 security keys and passkeys:** phishing-resistant, standards-based credentials stored on a hardware key or device. The private key never leaves the device, and the credential only works on the genuine website.
- **Certificate-based authentication (CBA):** sign-in with X.509 certificates, for example on smart cards.
- **Temporary Access Pass:** a time-limited passcode used to onboard new users or recover access.

## Multifactor authentication (MFA)

**MFA** requires more than one form of verification. Factors come from three categories:

- **Something you know:** a password or PIN.
- **Something you have:** a phone, hardware token, or security key.
- **Something you are:** a fingerprint or face scan.

Using two factors from **different** categories greatly reduces the chance of compromise, because an attacker would need to steal both. Microsoft has reported that MFA blocks the vast majority of account-compromise attacks.

**Security defaults** are a free, preconfigured set of identity security settings for Entra ID tenants. They require all users to register for MFA, require MFA for administrators, require MFA when needed for users, and block legacy authentication protocols that cannot do MFA. Security defaults suit organizations that don't use Conditional Access; organizations with Entra ID P1 or P2 usually use Conditional Access policies instead for finer control.

## Passwordless authentication

**Passwordless** methods replace the password with something the user has plus something they are or know, offering both higher security and convenience:

- **Windows Hello for Business:** best for users with their own Windows PC.
- **Microsoft Authenticator:** turns a phone into a passwordless credential.
- **FIDO2 security keys and passkeys:** ideal for shared devices or high-security roles, and **phishing-resistant**.

Because there is no password to type, there is nothing to phish, reuse, or leak.

## Password protection and management

While passwords remain, Entra ID helps make them stronger and easier to manage:

- **Microsoft Entra Password Protection** detects and blocks known weak passwords and their variants. A **global banned password list** maintained by Microsoft is applied automatically, and admins can add a **custom banned password list** with terms specific to the organization, such as its name or local sports teams. It can also be extended to on-premises Active Directory.
- **Smart lockout** locks out attackers trying to guess passwords while letting legitimate users keep working, by recognizing sign-ins from familiar locations.
- **Self-service password reset (SSPR)** lets users reset or unlock their own accounts after verifying their identity with registered methods, such as the Authenticator app or a phone number. This reduces help desk calls. With **password writeback**, resets in the cloud are written back to on-premises AD.

## Real-world scenario

A library had several staff accounts compromised through password spraying. It enables security defaults immediately so everyone registers for MFA. It then adds a custom banned password list including the library's name and city, and turns on SSPR with password writeback. Over the next year it rolls out Windows Hello for Business on staff laptops, FIDO2 keys for IT administrators, and Microsoft Authenticator passwordless sign-in for others. Help desk password-reset calls drop sharply.

## Common misconceptions

- *"SMS is as strong as any other MFA method."* App-based and phishing-resistant methods are stronger.
- *"Passwordless means less secure."* Passwordless methods are among the most secure options.
- *"Security defaults and Conditional Access are used together."* Organizations generally use one or the other.

## Key takeaways

- Entra ID supports passwords, phone, OATH tokens, Authenticator, Windows Hello, FIDO2 keys and passkeys, CBA, and Temporary Access Pass.
- MFA combines factors from different categories: know, have, are.
- Security defaults give free baseline MFA and block legacy authentication.
- Passwordless methods remove the password and can be phishing-resistant.
- Password Protection blocks banned passwords; smart lockout slows guessing; SSPR lets users reset their own passwords.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Authentication methods in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods), accessed December 9, 2026.
- [Eliminate bad passwords using Microsoft Entra Password Protection](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-password-ban-bad), accessed December 9, 2026.
