## Learning objectives

Explain the difference between an identity claim, authentication, and authorization. Identify authentication factors, distinguish multifactor authentication from a two-step check, and trace an access decision from sign-in through an application request.

## One sign-in, two decisions

A library assistant opens the device inventory application and enters a username. The username tells the application which account the assistant claims. Anyone who knows the name can make that claim. The application or an identity provider asks the person to prove control of an authenticator already associated with the account. Verifying that proof is **authentication**.

The assistant then requests a list of loans. The application checks whether the authenticated identity is allowed to read that list. Later the same assistant tries to erase a loan record. The application checks the rules again and denies the action. These are **authorization** decisions. The assistant passed authentication in both cases. The rules gave different answers because the requested actions differ.

Even a valid sign-in does not make every subsequent request trustworthy or privileged. An application needs to check whether the identity may perform the requested action on the specific resource. For example, letting a patron read loan records for their own account does not imply permission to read any loan record whose identifier they happen to know.

## How authentication factors work

A factor describes the kind of evidence an authenticator provides. A password demonstrates something you know. Possession of a phone or security key can be demonstrated when the device produces a code or signs a fresh challenge. A fingerprint or face is something you are. A username and password together provide only one authentication factor because a username is the account claim. Two separate passwords still test the same category.

Multifactor authentication, or MFA, requires evidence from more than one factor category. For example, a password and a code generated on an enrolled device combine knowledge and possession. Requiring a second factor reduces the harm of a leaked password, but security depends on how the proof is verified. A user may still be tricked into giving a short-lived code to a fake sign-in page. A phishing-resistant authenticator can tie its proof to the actual service, so proof made for one service cannot simply be used to authenticate to another.

Some devices unlock a cryptographic credential after the user enters a local PIN or touches a fingerprint sensor. The website verifies the signed challenge instead of receiving the PIN or biometric sample. The exact factor properties depend on the authenticator’s design and the requirements configured by the service. The important distinction is between local activation and the proof sent to the remote verifier.

## How an application carries a sign-in forward

It would be inconvenient to enter a password before every page load. Many applications create a session after successful sign-in and send the browser a session token, often in a cookie. That token lets the server recognize subsequent requests as part of the existing session. Protecting it matters because the application may accept it without demanding fresh credentials on every request.

A service can require a recent sign-in or stronger proof before a sensitive action, such as changing an enrolled authenticator. It can also invalidate a session on sign-out or after a report of compromise. Password resets and recovery procedures deserve care because a weak recovery process can undermine otherwise strong sign-in controls.

Authentication can happen at an identity provider. The inventory application can trust a verifiable assertion or token from that provider under an established trust relationship. The application still has to validate that the proof is intended for it, comes from the expected issuer, and is current. It then applies its authorization policy. That separation lets several applications share a sign-in service while enforcing different permission rules.

```mermaid
flowchart TD
  accTitle: From sign-in to a resource decision
  accDescr: The user claims an account and provides proof. If the proof fails, sign-in fails. If it succeeds, the application evaluates the identity, requested action, and resource under its policy. The application grants or denies that individual request.
  U["Claim account and provide proof"] --> V{"Proof verified?"}
  V -->|No| F["Sign-in fails"]
  V -->|Yes| P["Check action and resource against policy"]
  P --> D{"Policy permits request?"}
  D -->|Yes| G["Grant request"]
  D -->|No| R["Deny request"]
```

## Worked example

A contractor helps refresh public computers. The organization issues a temporary account and enrolls a security key. At sign-in, the system verifies a challenge signed by the enrolled credential. A directory places the contractor in a workstation-maintenance group. The device management application lets members of that group view an inventory and start approved update jobs. The same application denies them access to borrower records.

When the contract ends, the organization removes the group assignment and disables the account. Revoking access promptly may also require expiring active sessions or tokens, depending on the system. Removing a group assignment changes authorization. Disabling an account prevents future sign-ins and can trigger other protections. Verify both effects whenever the task is to end access, especially in systems that cache access decisions.

If the contractor cannot prove control of the enrolled key, investigate the authentication flow and the approved recovery process. If the contractor signs in successfully but the application returns an access-denied message on the inventory, examine the role assignment and application policy. These failures have different causes and should be ticketed accordingly.

## Compare the terms

| Step | Question | Example |
| --- | --- | --- |
| Identification | Which account are you claiming? | Enter a staff username |
| Authentication | Can you prove control of an authenticator for that account? | Respond with the enrolled security key |
| Authorization | May this identity perform this action on this resource? | Read inventory, with write access reserved for another role |

When studying, describe the evidence being checked and the action being requested separately. A facial scan on a phone might unlock a credential used during authentication. A purchase limit assigned to a role is an authorization rule. If both are present, identify which step the question asks about.

## Key takeaways

- Identification claims an account, authentication proves control of an authenticator, and authorization decides what that identity may do.
- Strong authentication combines factors from different categories: something you know, have, or are.
- An application still needs its own access decision after an identity provider confirms a sign-in.
- Ending access may require removing roles, disabling the account, and expiring active sessions or tokens.
- Diagnose sign-in failures and access-denied errors separately, because they have different causes.

## References

- [NIST SP 800-63B-4, Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html), accessed December 9, 2026.
- [Microsoft SC-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
