## Learning objectives

By the end of this lesson you should be able to:

- Describe the joiner, mover, and leaver stages of the identity lifecycle.
- Explain identity proofing, provisioning, and authenticator enrollment.
- Run an access review and recognize privilege creep and dormant accounts.
- Manage non-human identities such as service accounts and AI agents.

## Why identities need a lifecycle

Every person, device, and service that touches the organization's systems has an **identity**. If identities are created carelessly, they get too much access. If they are never reviewed, access piles up. If they are not removed, former staff and forgotten service accounts become easy entry points. **Identity and access management (IAM)** treats each identity as having a lifecycle: it is created, changes over time, is reviewed, and is eventually removed.

![A lifecycle diagram for identities: joiner, with identity proofing, account creation, and role assignment; mover, with removal of old access and addition of new role; review, where managers and resource owners confirm access; and leaver, with disabling sign-in, revoking sessions, removing groups, and transferring ownership. A box at the side lists non-human identities such as service accounts and AI agents, each needing an owner, least privilege, credential rotation, and a review date.](/graphics/cc/identity-lifecycle.svg)

## Start with a job, not an account

A new library employee works at a public desk. Identify their department, job functions, manager, and required resources. A **role** groups responsibilities and permissions. A role owner defines what membership enables. The approving manager confirms the person's assignment. Identity and access management tools can connect a reliable source of employment data, often the HR system, to directory provisioning and keep an auditable record of those decisions.

Before creating an account, the organization performs **identity proofing**: confirming that the person is who they claim to be, for example by checking identity documents during onboarding. Weak proofing lets an impostor obtain a legitimate account.

## Provision, change, and review

**Provisioning** creates or enables the identity and assigns the approved access. Establish a distinct account, enroll the required **authenticator** (such as an authenticator app or security key), and verify that the person can perform the intended work. Use secure, one-time methods to deliver initial credentials, and require the user to set their own.

A **mover** can have a more complex lifecycle than a **joiner**. When a desk employee transfers to procurement, remove obsolete permissions and assign the new role as approved. Repeatedly adding roles without removing old ones leads to **privilege accumulation**, also called privilege creep, which breaks least privilege.

An **access review** (also called recertification or attestation) asks whether current permissions still have a business reason, including dormant accounts, guests, privileged groups, and exceptions. Directory and identity governance tools can route decisions to resource owners and apply removals. Review the actual authorization boundary, because a directory list may miss accounts local to individual services. Privileged access is usually reviewed more often than standard access.

## Offboard people and services

On departure (the **leaver** stage), disable sign-in at the approved time, revoke sessions where supported, remove group assignments, and transfer ownership of shared resources through an accountable process. Collect devices and badges. Preserve audit evidence as needed. For sensitive departures, such as a terminated administrator, coordinate the timing with HR so access ends before or during the conversation.

Accounts are typically **disabled** first and **deleted** later, after any retention period, so that audit history and file ownership can be preserved.

## Non-human identities

A **service account**, API key, or **AI agent** also needs a named owner, defined permissions, credential rotation, review dates, and deprovisioning. Non-human identities often outnumber people and are easy to forget because no one leaves a job. Prefer managed identities that the platform rotates automatically, and avoid shared or interactive use of service accounts. Check that removing a service identity does not interrupt an unrelated workflow that still depends on it.

## Watch for misuse

Monitoring sign-ins helps detect stolen identities. An **impossible-travel** alert can signal unusually distant sign-ins in a short period. A mobile network or VPN can create misleading locations, so corroborate it with device, session, and timing evidence. Use the organization's MFA and access policies to handle elevated risk. **Dormant accounts** that suddenly become active also deserve investigation.

## Real-world scenario

An access review of the library's finance system finds 42 accounts. Thirty-five match current finance staff. Four belong to staff who moved to other departments last year and still have approval rights, two belong to people who left, and one is a service account with no owner. The reviewer removes the movers' finance roles, disables the leavers' accounts and asks HR why the leaver process missed them, and assigns an owner to the service account, rotating its credential. The leaver process is updated to trigger directly from the HR system.

## Common misconceptions

- *"Deleting the account immediately is always best."* Disabling first preserves audit evidence and data ownership.
- *"Access reviews are only for auditors."* They catch privilege creep and forgotten accounts that attackers exploit.
- *"Service accounts don't need owners."* Unowned accounts are rarely rotated or removed.

## Key takeaways

- The lifecycle is joiner, mover, review, and leaver, driven by a reliable source such as HR.
- Proof identity before provisioning and enroll strong authenticators.
- Remove old access on moves to prevent privilege creep; review access regularly.
- On departure, disable sign-in, revoke sessions, remove groups, and transfer ownership.
- Service accounts and AI agents need owners, least privilege, rotation, and review dates.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-63A, Identity Proofing and Enrollment](https://pages.nist.gov/800-63-4/sp800-63a.html), accessed December 9, 2026.
- [NIST glossary: identity and access management](https://csrc.nist.gov/glossary/term/identity_and_access_management), accessed December 9, 2026.
