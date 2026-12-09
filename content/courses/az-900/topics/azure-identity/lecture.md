## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Entra ID and Microsoft Entra Domain Services.
- Describe authentication methods: single sign-on, MFA, and passwordless.
- Describe external identities and Conditional Access.
- Explain Azure RBAC, Zero Trust, defense in depth, and Microsoft Defender for Cloud.

## Directory services

**Microsoft Entra ID** (formerly Azure Active Directory) is Microsoft's cloud-based identity and access management service. It lets staff sign in and access Microsoft cloud apps, such as Microsoft 365 and the Azure portal, and thousands of other SaaS apps. Entra ID provides authentication, single sign-on, application management, device management, and identity protection, including detecting sign-in attempts from unfamiliar locations or leaked credentials.

Organizations with an on-premises Active Directory can **synchronize** users to Entra ID with **Microsoft Entra Connect**, so people use one identity everywhere.

**Microsoft Entra Domain Services** provides managed domain services, such as domain join, Group Policy, LDAP, and Kerberos/NTLM authentication, without deploying domain controllers yourself. It helps move legacy applications that need these traditional protocols to the cloud.

## Authentication methods

**Authentication** proves an identity. Azure supports several methods:

- **Single sign-on (SSO):** users sign in once and access multiple applications without signing in again. Fewer passwords make life easier and reduce password reuse, and removing access in one place removes it everywhere.
- **Multifactor authentication (MFA):** requires two or more of something you **know** (password), something you **have** (phone, security key), and something you **are** (fingerprint, face). Entra MFA can use the Microsoft Authenticator app, SMS, or voice calls.
- **Passwordless:** removes the password entirely, using strong methods such as **Windows Hello for Business**, the **Microsoft Authenticator app**, or **FIDO2 security keys** (passkeys). These are both more secure and more convenient.

![A diagram shows a staff member signing in. Microsoft Entra ID authenticates them using passwordless sign-in or MFA. Conditional Access evaluates signals: who the user is, their location, device health, application, and risk, then decides to allow, require MFA, or block. If allowed, Azure RBAC checks the user's role at a scope, such as reader on a resource group, before granting access. Around the protected data, concentric defense in depth layers are drawn: physical security, identity and access, perimeter, network, compute, application, and data. Microsoft Defender for Cloud watches across the layers and gives a secure score.](/graphics/az/azure-identity.svg)

## External identities

**Microsoft Entra External ID** lets people outside your organization, such as partners, suppliers, or customers, access your apps and resources using their own identities, for example their work account, a Google account, or a social identity.

- **B2B collaboration** invites external users as guests to use your apps, while their identity stays managed by their home organization.
- **Customer identity** scenarios let you build apps where consumers sign up and sign in with their own accounts.

## Conditional Access

**Conditional Access** is an Entra ID tool that uses **signals** to decide whether to allow access. Signals include the user or group, location (IP range or country), device (compliant or not), application, and real-time sign-in risk. Based on these signals, a policy can **allow access**, **require MFA** or a compliant device, or **block access**. For example, require MFA when users sign in from outside the library network, and block access from countries where the library has no staff.

## Azure role-based access control (RBAC)

**Azure RBAC** controls what authenticated users can do with Azure resources. You assign a **role** (a set of permissions) to a **security principal** (user, group, service principal, or managed identity) at a **scope**. Common built-in roles:

- **Owner:** full access, including assigning roles to others.
- **Contributor:** create and manage all resources, but cannot grant access.
- **Reader:** view resources only.

Scopes follow the hierarchy: management group, subscription, resource group, or a single resource. Permissions assigned at a higher scope are **inherited** by everything below. RBAC is an **allow** model: if you have Reader at the subscription and Contributor on a resource group, you can contribute to that resource group.

## Zero Trust

**Zero Trust** assumes breach and verifies each request as though it came from an uncontrolled network. Its principles:

- **Verify explicitly:** authenticate and authorize using all available signals.
- **Use least-privilege access:** just-in-time and just-enough access.
- **Assume breach:** segment access, encrypt end to end, and use analytics to detect threats.

## Defense in depth

**Defense in depth** uses layered protections so that if one layer is breached, the next slows the attacker. Microsoft describes seven layers, from outside in: **physical security**, **identity and access**, **perimeter** (DDoS protection, firewalls), **network** (segmentation, NSGs), **compute** (secure VMs, patching), **application** (secure code), and **data** (encryption, access control).

## Microsoft Defender for Cloud

**Microsoft Defender for Cloud** is a cloud-native application protection platform that monitors security posture and protects workloads in Azure, on premises, and in other clouds. It continuously assesses resources, gives a **secure score**, recommends hardening steps, and detects threats with built-in **Defender plans** for servers, storage, databases, containers, and more. It extends to hybrid and multi-cloud resources through Azure Arc and native connectors.

## Real-world scenario

Library staff sign in with passwordless Microsoft Authenticator. A Conditional Access policy requires a compliant device for the Azure portal and blocks sign-ins from unexpected countries. A volunteer developer is given Contributor on one resource group only. A partner university's researchers are invited as B2B guests to a shared archive. Defender for Cloud flags a storage account allowing public access, and the team fixes it, raising the secure score.

## Common misconceptions

- *"Entra ID is just on-premises Active Directory in the cloud."* It is a cloud identity service; Domain Services provides traditional domain features.
- *"Authentication and authorization are the same."* Entra ID authenticates; RBAC authorizes actions on resources.
- *"Zero Trust means trusting no one ever."* It means verifying every request explicitly.

## Key takeaways

- Entra ID is cloud identity; Entra Domain Services provides managed legacy domain features.
- SSO, MFA, and passwordless methods strengthen and simplify authentication.
- External ID lets partners and customers use their own identities; Conditional Access uses signals to allow, require MFA, or block.
- Azure RBAC assigns roles to principals at scopes, inherited downward.
- Zero Trust, defense in depth, and Defender for Cloud guide and monitor security posture.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [What is Conditional Access?](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview), accessed December 9, 2026.
- [What is Azure RBAC?](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview), accessed December 9, 2026.
