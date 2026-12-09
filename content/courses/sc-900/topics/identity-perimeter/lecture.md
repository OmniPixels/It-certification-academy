## Learning objectives

By the end of this lesson you should be able to:

- Explain why identity is the primary security perimeter.
- Describe the four pillars of an identity infrastructure.
- Describe identity providers and modern authentication.
- Describe directory services, Active Directory, and federation.

## Identity as the primary security perimeter

Traditionally, security focused on the network perimeter: a firewall around the corporate network, with everything inside trusted. That model no longer fits. Staff work from home and on mobile devices, use SaaS applications outside the network, and collaborate with partners. Data lives in the cloud, not just in the office.

Today, **identity** is the primary security perimeter. An identity is a set of attributes that defines a user, application, device, or service. Every access request starts with an identity, so protecting identities, and checking each request, protects resources wherever they are. If an attacker steals a password, they can walk straight past a network firewall; strong identity controls stop them.

![A diagram shows identity at the center of a modern perimeter, surrounded by users at home, mobile devices, SaaS apps, partners, and cloud data. Four identity pillars are listed: administration, authentication, authorization, and auditing. Below, a modern authentication flow shows a user requesting an app; the app redirects to an identity provider such as Microsoft Entra ID; the identity provider authenticates the user and issues a security token; the app trusts the token. A federation panel shows a trust relationship between two organizations' identity providers so users from one can access the other's apps without a new account.](/graphics/sc/identity-perimeter.svg)

## Four pillars of identity

Microsoft describes four pillars of an identity infrastructure:

- **Administration:** creating and managing identities for users, devices, and services, and controlling how and when they change over their lifecycle.
- **Authentication (AuthN):** proving an identity is who it claims to be, for example with a password plus MFA. It establishes trust in the identity.
- **Authorization (AuthZ):** determining what an authenticated identity can access and do.
- **Auditing:** tracking who does what, when, where, and how, to understand activity and detect problems, and to meet compliance needs.

## Identity providers and modern authentication

**Modern authentication** is the term for authentication and authorization between a client (such as a laptop or phone) and a server, using standards such as OAuth 2.0, OpenID Connect, and SAML. At its center is an **identity provider (IdP)**.

An identity provider creates, maintains, and manages identity information while offering authentication, authorization, and auditing services. With modern authentication, all services, including authentication services, are supplied by a central IdP. When a user opens an app, the app redirects them to the IdP, which authenticates them and issues a **security token**. The app trusts the IdP and accepts the token instead of handling passwords itself. **Microsoft Entra ID** is an example of a cloud-based identity provider; others include Google, Meta, and Apple.

Because the IdP is central, it enables **single sign-on (SSO)**: a user signs in once and uses many apps. It also lets security teams apply MFA, Conditional Access, and monitoring in one place.

## Directory services and Active Directory

A **directory** is a hierarchical structure that stores information about objects on a network, such as users, groups, and devices. A **directory service** stores directory data and makes it available to network users, administrators, services, and applications.

**Active Directory (AD)** is the set of directory services Microsoft developed for on-premises Windows domain-based networks. The best-known service is **Active Directory Domain Services (AD DS)**, which stores information about domain members, verifies credentials, and defines access rights. A server running AD DS is a **domain controller**.

AD DS is a central part of many organizations, but it was designed for on-premises networks and is not built for internet-based cloud apps, SaaS, or mobile devices. **Microsoft Entra ID** is the cloud-based identity and access management service that addresses these needs. Organizations commonly connect them: **Microsoft Entra Connect** synchronizes users from on-premises AD to Entra ID, giving people one identity in both places.

## Federation

**Federation** enables access to services across organizational or domain boundaries by establishing **trust relationships** between their identity providers. With federation, a user doesn't need a separate username and password in every organization. For example, a researcher at a partner university signs in with her university account, and the library's app trusts her university's IdP to authenticate her.

In a federated arrangement:

- The service's IdP is configured to **trust** the other organization's IdP.
- When the user signs in, authentication happens at their **home** IdP, which sends a token.
- The service accepts the token based on the trust relationship.

Trust is not always bidirectional: organization A may trust B's IdP without B trusting A's. Federation is how many "sign in with your work account" and social sign-in options work.

## Real-world scenario

A library consortium uses Microsoft Entra ID as its identity provider. Staff sign in once and reach email, the catalog admin portal, and the HR system through SSO. On-premises Active Directory still runs the branch PCs, and Entra Connect keeps user accounts in sync so a password change applies everywhere. For a research project, the consortium federates with a partner university, so researchers sign in with their university accounts. Audit logs in Entra ID show who accessed what, supporting a privacy review.

## Common misconceptions

- *"The network firewall is the main defense."* Identity is the primary perimeter in a cloud and mobile world.
- *"Entra ID is simply AD DS hosted in the cloud."* They are different services that can be synchronized.
- *"Federation copies all user accounts into the partner's directory."* Users keep authenticating with their home IdP.

## Key takeaways

- Identity is the primary security perimeter because users, devices, and data are everywhere.
- The four identity pillars are administration, authentication, authorization, and auditing.
- An identity provider centrally authenticates users and issues tokens, enabling SSO and modern authentication.
- Directory services store objects; AD DS serves on-premises networks, while Entra ID serves cloud identity.
- Federation uses trust between identity providers so users can access services across organizations.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Learn: Describe identity concepts](https://learn.microsoft.com/en-us/training/modules/describe-identity-principles-concepts/), accessed December 9, 2026.
- [Federation with Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/architecture/auth-federation), accessed December 9, 2026.
