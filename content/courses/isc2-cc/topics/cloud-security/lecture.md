## Learning objectives

By the end of this lesson you should be able to:

- Identify the five essential characteristics of cloud computing.
- Compare IaaS, PaaS, and SaaS, and public, private, community, and hybrid deployment models.
- Apply the shared responsibility model to decide who fixes a given problem.
- Describe common cloud risks and controls, including misconfiguration and identity.

## Identify what makes a service cloud-like

NIST defines five essential characteristics. A team can request resources **on demand** (self-service), reach services over the network (**broad network access**), use pooled capacity (**resource pooling**), expand or contract quickly (**rapid elasticity**), and pay for what it uses (**measured service**). Rapid elasticity can meet a short-lived usage spike. A measured service makes it possible to track consumption. Both can increase costs if resources expand without limits or are left running.

## Compare service and deployment models

With **infrastructure as a service (IaaS)**, a provider runs physical hardware and virtualization while the customer manages guest operating systems, applications, data, and access. Virtual machines are the classic example. With **platform as a service (PaaS)**, the provider also runs more of the application platform, such as a managed database or web app host, and the customer manages the application and its configuration. With **software as a service (SaaS)**, the provider supplies the finished application, such as email or document storage. Customers still control their data use, user access, and tenant settings as applicable.

![A shared responsibility diagram with three columns for IaaS, PaaS, and SaaS and rows for data, identities and access, applications, operating system, network controls, virtualization, physical hosts, and the physical data center. Customer-managed rows are shaded orange and provider-managed rows blue. In IaaS the customer manages data through the operating system; in PaaS the customer manages data, identities, and applications; in SaaS the customer still manages data and identities and access. A banner across the top says data, accounts, and access are always the customer's responsibility.](/graphics/cc/cloud-security.svg)

**Deployment models** describe how and for whom the cloud is organized:

- **Public cloud** uses a provider's shared service offering.
- **Private cloud** serves a single organization and can be hosted on or off premises.
- **Community cloud** is arranged for organizations with shared concerns, such as government agencies.
- **Hybrid cloud** combines distinct environments that remain separate but can work together, such as on-premises systems connected to public cloud.

Service model describes who operates parts of the service. Deployment model describes how and for whom the cloud is organized. **Multi-cloud** means using more than one provider.

## Check the responsibility at the point of failure

The **shared responsibility model** divides security duties. The provider is always responsible for the physical data centers, hardware, and the host infrastructure. The customer is always responsible for its data, its accounts and identities, and how it configures access. Everything in between shifts depending on the service model.

A library uses a SaaS document service. A staff member makes a confidential file available through a broadly shareable link. The provider operates the service, while the customer remains responsible for appropriate tenant sharing policy and use. In an IaaS system the customer commonly also patches its own guest operating system. Read the actual provider agreement and service documentation instead of assuming every product puts the boundary in the same place.

For a managed AI service, inventory the prompts and training data the customer submits, who can access outputs, and what controls the provider offers. A managed platform does not decide which patron data the library is allowed to send.

## Common cloud risks and controls

| Risk | Control |
| --- | --- |
| **Misconfiguration**, such as a public storage bucket | Secure baselines, configuration scanning, policy guardrails |
| **Compromised accounts** | MFA, conditional access, least-privilege roles |
| Exposed **API keys** in code | Secret management, scanning repositories, rotating keys |
| **Data residency** and legal requirements | Choose regions, review contracts |
| Unexpected **cost** from elastic resources | Budgets, alerts, tagging, shutting down unused resources |
| Provider outage | Multi-region design, backups, exit plans |

Most cloud breaches come from customer misconfiguration and stolen credentials, not from failures of the provider's infrastructure. Providers publish **compliance reports**, such as SOC 2 and ISO 27001 certificates, that customers can review as part of due diligence.

## Real-world scenario

The library moves its event booking app from an on-premises server to a PaaS web app with a managed database. The provider now patches the operating system and database engine. The library still manages the app code, who can deploy, MFA for administrators, database firewall rules, and backups retention settings. During review, the team finds the database allows connections from any internet address. They restrict it to the web app only, a customer responsibility that the move did not remove.

## Common misconceptions

- *"The cloud provider handles all security."* Customers always own their data, identities, and configuration.
- *"SaaS means no security work for the customer."* Sharing settings, users, and data handling remain customer tasks.
- *"Private cloud must be on premises."* It can be hosted by a third party for one organization.

## Key takeaways

- Cloud characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- IaaS, PaaS, and SaaS shift progressively more operation to the provider.
- Public, private, community, and hybrid describe who the cloud serves and how.
- Under shared responsibility, the customer always owns data, identities, and access configuration.
- Misconfiguration and stolen credentials are leading cloud risks.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-145, The NIST Definition of Cloud Computing](https://csrc.nist.gov/pubs/sp/800/145/final), accessed December 9, 2026.
- [CISA Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture), accessed December 9, 2026.
