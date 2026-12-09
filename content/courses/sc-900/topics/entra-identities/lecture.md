## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Entra ID and its purpose.
- Describe the types of identities: users, devices, groups, and workload identities.
- Explain service principals and managed identities.
- Describe hybrid identity and how synchronization works.

## Microsoft Entra ID

**Microsoft Entra ID** (formerly Azure Active Directory) is Microsoft's cloud-based identity and access management service. Organizations use it to let employees, guests, and others sign in and access the resources they need, including:

- Internal resources, such as apps on the corporate network and intranet.
- External resources, such as Microsoft 365, the Azure portal, and thousands of SaaS applications.

Entra ID simplifies identity management for **IT administrators** (control access, automate user provisioning, enforce MFA), **app developers** (add SSO and standards-based authentication to their apps), **users** (single sign-on, self-service password reset), and **online service subscribers** (Microsoft 365, Dynamics 365, and Azure subscribers are already Entra ID tenants).

Each organization gets a **tenant**: a dedicated, isolated instance of Entra ID. Entra ID is available in several editions: **Free**, **Microsoft Entra ID P1**, and **Microsoft Entra ID P2**, with more advanced features in the higher tiers, such as Conditional Access (P1) and Identity Protection and Privileged Identity Management (P2). **Microsoft Entra ID Governance** and **Microsoft Entra Suite** add further identity governance and access capabilities.

![A diagram shows a Microsoft Entra ID tenant containing several identity types: user identities for members and guests, groups, device identities that are registered, joined, or hybrid joined, and workload identities including applications with service principals and managed identities assigned to Azure resources. On the left, an on-premises Active Directory is connected to the tenant by Microsoft Entra Connect Sync or Cloud Sync. Three hybrid sign-in options are shown: password hash synchronization, pass-through authentication, and federation.](/graphics/sc/entra-identities.svg)

## Types of identities

Entra ID manages several kinds of identities.

**Human identities:**

- **Internal (member) users:** employees and others who belong to the organization.
- **External (guest) users:** partners, vendors, and suppliers invited through B2B collaboration, who sign in with their own credentials.

**Groups** collect identities so access can be assigned once. **Security groups** grant access to resources; **Microsoft 365 groups** also provide shared mailboxes, calendars, and files. Membership can be **assigned** manually or **dynamic**, based on attributes such as department.

**Device identities:** a device such as a laptop or phone can have an identity in Entra ID, which lets administrators make access decisions based on the device.

- **Microsoft Entra registered:** personal devices (bring your own device) registered to access organizational resources.
- **Microsoft Entra joined:** organization-owned devices joined directly to Entra ID.
- **Hybrid Microsoft Entra joined:** devices joined to on-premises Active Directory and also registered with Entra ID.

Devices can be managed with **Microsoft Intune**, and their compliance can feed Conditional Access.

## Workload identities

A **workload identity** is an identity assigned to software, such as an application, service, script, or container, so it can authenticate and access other services. Workload identities are increasing quickly and need protection just like user accounts.

- **Applications and service principals:** when you register an app in Entra ID, an **application object** is created as a global definition. A **service principal** is the local representation of that app in a tenant: it defines what the app can do and who can access it. Service principals typically authenticate with secrets or certificates, which must be stored and rotated.
- **Managed identities:** a special type of service principal that Azure manages automatically. There are no credentials for developers to handle. A **system-assigned** managed identity is tied to one Azure resource and deleted with it; a **user-assigned** managed identity is a standalone resource that can be assigned to several resources.

For example, a library web app can use a managed identity to read secrets from Azure Key Vault without any password stored in code.

## Hybrid identity

Many organizations run both on-premises Active Directory and Entra ID. **Hybrid identity** gives users a common identity for both, so they can access on-premises and cloud resources with the same credentials.

Synchronization is done by:

- **Microsoft Entra Connect Sync:** an on-premises server application that synchronizes users, groups, and other objects from AD to Entra ID.
- **Microsoft Entra Cloud Sync:** a lighter agent-based service managed from the cloud, suited to multi-forest and disconnected scenarios.

Hybrid sign-in can use three methods:

- **Password hash synchronization (PHS):** a hash of the user's password hash is synchronized to Entra ID, which authenticates users in the cloud. Simplest and resilient if on-premises is down.
- **Pass-through authentication (PTA):** Entra ID passes the sign-in to an on-premises agent that validates the password against AD, so passwords are verified on premises.
- **Federation:** authentication is handed off to a separate trusted system, such as AD FS, for advanced requirements.

## Real-world scenario

A library consortium has staff accounts in on-premises AD. It deploys Entra Connect Sync with password hash synchronization, so staff use the same password for branch PCs and Microsoft 365. Library-owned laptops are Entra joined and managed by Intune. Volunteers from a partner charity are invited as guests. The catalog web app uses a system-assigned managed identity to read its database connection string from Key Vault, and the old reporting script's service principal is given a certificate that is rotated every six months.

## Common misconceptions

- *"Guests need new usernames and passwords."* B2B guests sign in with their own credentials.
- *"Managed identities need passwords stored in code."* Azure manages their credentials automatically.
- *"Hybrid identity means two separate accounts per user."* It gives users one common identity.

## Key takeaways

- Entra ID is Microsoft's cloud identity and access management service; each organization has a tenant.
- Identity types include member and guest users, groups, devices, and workload identities.
- Service principals represent applications; managed identities are service principals with credentials managed by Azure.
- Hybrid identity synchronizes on-premises AD with Entra ID using Connect Sync or Cloud Sync.
- Hybrid sign-in methods are password hash sync, pass-through authentication, and federation.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Microsoft Entra ID?](https://learn.microsoft.com/en-us/entra/fundamentals/whatis), accessed December 9, 2026.
- [What are workload identities?](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview), accessed December 9, 2026.
