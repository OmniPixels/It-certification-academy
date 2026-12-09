## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Entra ID Governance and the identity lifecycle.
- Describe access reviews and entitlement management.
- Describe the capabilities of Privileged Identity Management (PIM).
- Describe Microsoft Entra ID Protection, risk types, and remediation.

## Microsoft Entra ID Governance

**Microsoft Entra ID Governance** helps organizations make sure the **right people** have the **right access** to the **right resources** at the **right time**, and that access is reviewed and removed when no longer needed. It balances productivity with security and gives auditors evidence of control.

Governance addresses the **identity lifecycle**, often called **joiner, mover, leaver**:

- **Joiner:** a new employee needs accounts and access on day one.
- **Mover:** a person changes jobs and needs new access, and their old access removed.
- **Leaver:** a person leaves, and all access must be removed promptly.

**Lifecycle workflows** automate these tasks, such as generating a Temporary Access Pass before a start date, adding users to groups, or removing access and sending notifications on the last day. Provisioning can be driven from HR systems.

![A diagram shows Microsoft Entra ID Governance around the identity lifecycle of joiner, mover, and leaver with lifecycle workflows. Entitlement management offers access packages that users request, with approval and expiry. Access reviews periodically ask managers or users to confirm access, and remove it if denied. Privileged Identity Management shows an eligible administrator activating a role just in time, with MFA, approval, justification, and a time limit, while the activation is audited. Microsoft Entra ID Protection detects user risk and sign-in risk, such as leaked credentials or unfamiliar sign-in properties, and feeds risk-based Conditional Access that requires MFA or a secure password change.](/graphics/sc/entra-governance.svg)

## Entitlement management

**Entitlement management** lets organizations bundle access into **access packages**: a set of groups, apps, and SharePoint sites that a role needs, with policies on who can request it, who approves, and when it expires. For example, a "Branch volunteer" package can include the volunteer scheduling app and a Teams channel, be requestable by guests from a partner charity, require approval by a branch manager, and expire after six months. This works well for external users and project-based access.

## Access reviews

**Access reviews** let organizations efficiently manage group memberships, access to enterprise applications, and role assignments. Users' access is reviewed on a regular basis to make sure only the right people still have access.

Reviewers can be:

- The **resource or group owner**.
- The users' **managers**.
- Selected reviewers.
- The users themselves, in **self-review**.

Reviews can be **one-time** or **recurring** (weekly, monthly, quarterly, annually). When a review ends, results can be **auto-applied**, removing access for users who were denied or not reviewed. Access reviews are especially useful for guest users, privileged roles, and sensitive applications. They require Microsoft Entra ID P2 or ID Governance licensing.

## Privileged Identity Management (PIM)

**Privileged Identity Management (PIM)** is a service in Entra ID to manage, control, and monitor access to important resources. It reduces the risk of excessive, unnecessary, or misused access permissions. Key capabilities:

- **Just-in-time privileged access:** users are made **eligible** for a role instead of permanently assigned. When they need it, they **activate** the role for a limited period.
- **Time-bound access:** assignments can have start and end dates.
- **Approval to activate:** require a designated approver to approve activation.
- **Enforce MFA** to activate a role.
- **Justification:** require users to explain why they are activating.
- **Notifications** when privileged roles are activated.
- **Access reviews** of privileged roles to confirm they're still needed.
- **Audit history** of all activations and changes for internal or external audits.

PIM works for both Microsoft Entra roles (such as Global Administrator) and Azure resource roles (such as Owner on a subscription).

## Microsoft Entra ID Protection

**Microsoft Entra ID Protection** helps organizations detect, investigate, and remediate identity-based risks. It uses Microsoft's huge volume of signals, trillions daily, to identify threats.

It calculates two kinds of risk:

- **Sign-in risk:** the probability that a given sign-in was not made by the account owner. Detections include **anonymous IP address** use, **atypical travel**, **malware-linked IP addresses**, **unfamiliar sign-in properties**, **password spray**, and **token anomalies**.
- **User risk:** the probability that the identity or account is compromised. Detections include **leaked credentials** found on the dark web and threat intelligence indicating the user is under attack.

Risk levels are low, medium, or high. Organizations can respond with **risk-based Conditional Access policies**, for example requiring MFA when sign-in risk is medium or high, or requiring a **secure password change** when user risk is high. Users can self-remediate, or administrators can investigate using **risk reports** (risky users, risky sign-ins, risk detections) and dismiss or confirm compromise. Data can be exported to a SIEM such as Microsoft Sentinel.

## Real-world scenario

At a library, Global Administrator is held by two people as eligible roles in PIM; activation requires MFA, a justification, and lasts at most four hours. Quarterly access reviews ask branch managers to confirm their staff's access to the patron database, automatically removing anyone not confirmed. Volunteers request an access package that expires after six months. One evening, ID Protection flags leaked credentials for a staff member; the risk policy forces a secure password change at next sign-in, and the security team reviews the user's recent activity.

## Common misconceptions

- *"PIM removes administrators entirely."* It makes them eligible and grants access just in time.
- *"Access reviews happen automatically without reviewers."* Reviewers decide; results can then be auto-applied.
- *"ID Protection blocks every risky sign-in by itself."* Responses are defined through risk-based policies.

## Key takeaways

- Entra ID Governance manages the joiner, mover, leaver lifecycle with workflows and entitlement management.
- Access packages bundle resources with request, approval, and expiry policies.
- Access reviews regularly confirm that users still need access and can auto-remove denied access.
- PIM provides just-in-time, time-bound, approved, MFA-protected, audited privileged access.
- ID Protection detects sign-in risk and user risk and drives risk-based Conditional Access.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Microsoft Entra Privileged Identity Management?](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure), accessed December 9, 2026.
- [What is Microsoft Entra ID Protection?](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection), accessed December 9, 2026.
