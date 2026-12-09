## Learning objectives

By the end of this lesson you should be able to:

- Explain authentication, authorization, and accounting (AAA) and how they work together.
- Compare authentication factors and explain why multifactor authentication (MFA) is stronger.
- Apply least privilege, role-based access control, and account lifecycle practices.
- Compare RADIUS and TACACS+ for centralized network AAA.

## Why AAA matters

Almost every security incident involves an account doing something it should not. Strong access management makes sure the right person signs in, gets only the access they need, and leaves a trail of what they did. Cisco network devices, Wi-Fi networks, VPNs, and cloud applications all rely on the same three-part model, so it appears across this whole course.

## The three A's

- **Authentication** answers "Who are you?" The user or device proves its identity, for example with a password and a code from an authenticator app.
- **Authorization** answers "What are you allowed to do?" After identity is proven, the system grants specific permissions, such as read-only access to a switch or administrator rights on a server.
- **Accounting** answers "What did you do?" The system records sign-ins, commands, and changes, with timestamps, so activity can be reviewed later.

Identification comes first: claiming an identity by typing a username. Authentication proves the claim. Authorization should never be granted on the basis of an unproven claim.

![A diagram shows a technician signing in to a network switch. The switch forwards the request to a central AAA server, which checks the directory. The AAA server returns accept or reject plus permitted commands, and the switch sends accounting records of each command back to the AAA server.](/graphics/ccst/access-management.svg)

## Authentication factors

Factors are categories of evidence:

| Factor | Examples | Weakness |
| --- | --- | --- |
| Something you know | Password, PIN, security question | Can be guessed, phished, or reused |
| Something you have | Phone authenticator app, hardware security key, smart card | Can be lost or stolen |
| Something you are | Fingerprint, face recognition | Cannot be changed if compromised |

Some systems also consider **somewhere you are** (location) or **something you do** (typing patterns), usually as extra risk signals.

**Multifactor authentication** requires factors from at least two different categories. A password plus a PIN is still single-factor, because both are things you know. A password plus a hardware key is MFA. Phishing-resistant methods, such as FIDO2 security keys and passkeys, are stronger than SMS codes because they are tied to the real website and cannot be replayed on a fake one.

**Single sign-on (SSO)** lets a user authenticate once to an identity provider and then reach many applications. It reduces password fatigue but makes that one account very valuable, so SSO should always be paired with MFA.

## Authorization principles

- **Least privilege** grants only the access needed to perform a job, for only as long as it is needed. A help desk technician may reset passwords but should not be able to change firewall rules.
- **Role-based access control (RBAC)** assigns permissions to roles, such as "Help Desk" or "Network Admin," and then assigns people to roles. When someone changes jobs, you change their role rather than editing dozens of permissions.
- **Separation of duties** splits sensitive tasks so no single person can complete them alone, such as requiring one person to request a firewall change and another to approve it.
- **Privileged accounts** should be separate from everyday accounts. An administrator reads email with a normal account and uses an admin account only for admin work.

## The account lifecycle

Access management is a lifecycle, not a one-time setup:

1. **Provisioning:** create the account when a person joins, with access based on their role.
2. **Changes:** adjust access when they change jobs, and remove access they no longer need. Skipping this step causes *privilege creep*.
3. **Review:** managers periodically confirm that each person's access is still appropriate.
4. **Deprovisioning:** disable accounts promptly when people leave. Former employees' active accounts are a common attack path.

Shared and generic accounts, such as "frontdesk," undermine accounting because you cannot tell who did what. Use individual accounts wherever possible.

## Centralized AAA: RADIUS and TACACS+

Instead of storing local usernames on every switch, router, and access point, organizations point devices to a central AAA server that checks a directory such as Active Directory.

| Feature | RADIUS | TACACS+ |
| --- | --- | --- |
| Transport | UDP | TCP port 49 |
| Encryption | Encrypts only the password in the request | Encrypts the entire message body |
| AAA separation | Combines authentication and authorization | Separates all three functions |
| Typical use | Network access: Wi-Fi (802.1X), VPN | Device administration: per-command authorization on routers and switches |

RADIUS is an open standard used widely for user network access. TACACS+ is commonly used for administering Cisco network devices because it can authorize and log each individual command. Devices should keep a local emergency account in case the AAA server is unreachable, protected with a strong password and stored securely.

## Scenario: the contractor who never left

A security review finds that a contractor who finished work six months ago still has an active VPN account, and the logs show a sign-in last week from another country. The failure is in deprovisioning. The immediate steps are to disable the account, preserve the VPN logs, and report the activity as a possible incident. The longer-term fix is a process that ties account expiry to contract end dates and quarterly access reviews.

## Common misconceptions

- *"Two passwords equal MFA."* Both are something you know, so it is still single-factor.
- *"Authentication and authorization are the same."* Proving who you are does not decide what you may do.
- *"Admins should have full rights on their daily account for convenience."* Separate privileged accounts limit damage if the daily account is phished.

## Key takeaways

- AAA means authentication (who you are), authorization (what you can do), and accounting (what you did).
- MFA combines different factor types; phishing-resistant methods are strongest.
- Least privilege, RBAC, and separation of duties keep authorization tight.
- Manage accounts through their whole lifecycle and disable leavers promptly.
- RADIUS (UDP, password encrypted) suits network access; TACACS+ (TCP 49, full encryption, per-command control) suits device administration.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-63B Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html), accessed December 9, 2026.
- [RFC 8907, The TACACS+ Protocol](https://www.rfc-editor.org/rfc/rfc8907), accessed December 9, 2026.
