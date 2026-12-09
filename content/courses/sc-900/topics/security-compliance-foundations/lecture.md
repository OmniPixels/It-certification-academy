## Learning objectives

By the end of this lesson you should be able to:

- Describe the shared responsibility model across on-premises, IaaS, PaaS, and SaaS.
- Describe defense in depth and its layers.
- Describe the Zero Trust model and its principles and pillars.
- Describe encryption and hashing, and governance, risk, and compliance (GRC) concepts.

## Shared responsibility

In an on-premises datacenter, the organization owns everything. When it moves to the cloud, some responsibilities transfer to the provider. The split depends on the service type:

- In **IaaS**, the provider handles physical datacenter, network, and hosts. The customer manages the operating system, network controls, applications, identity infrastructure, and data.
- In **PaaS**, the provider also manages the operating system and much of the platform.
- In **SaaS**, the provider runs nearly everything, including the application.

In every model, the customer always remains responsible for **information and data**, **devices** (mobile and PCs), and **accounts and identities**. A library using Microsoft 365 must still manage who has accounts, protect them with MFA, and decide how files are shared.

![A diagram has three parts. On the left, a shared responsibility bar shows that information and data, devices, and accounts and identities are always the customer's job across on-premises, IaaS, PaaS, and SaaS. In the middle, defense in depth is drawn as layers around data: physical, identity and access, perimeter, network, compute, application, and data. On the right, the Zero Trust principles verify explicitly, least privilege, and assume breach sit above six pillars: identities, devices, applications, data, infrastructure, and networks. Underneath, encryption is shown as a lock using keys that can be reversed, while hashing turns input into a fixed digest that cannot be reversed.](/graphics/sc/security-compliance-foundations.svg)

## Defense in depth

**Defense in depth** uses layered security controls so that if one layer fails, others still protect the data. Each layer slows an attacker and gives defenders more chances to detect them. Common layers, from outside in:

- **Physical security:** restricting access to datacenters and devices.
- **Identity and access:** controlling who can sign in, with MFA and Conditional Access.
- **Perimeter:** DDoS protection and firewalls at the network edge.
- **Network:** segmentation and traffic filtering between resources.
- **Compute:** securing VMs and endpoints, patching, and endpoint protection.
- **Application:** secure code and removing vulnerabilities.
- **Data:** encryption and access control for the data itself.

The goal is to protect **confidentiality**, **integrity**, and **availability** (the CIA triad).

## The Zero Trust model

**Zero Trust** assumes that everything is on an open, untrusted network, even resources behind the corporate firewall. Instead of trusting a request because it comes from inside, Zero Trust verifies every request. Its three guiding principles are:

- **Verify explicitly:** always authenticate and authorize based on all available data points, including identity, location, device, service, and anomalies.
- **Use least-privileged access:** limit access with just-in-time and just-enough access, and risk-based adaptive policies.
- **Assume breach:** segment access, verify end-to-end encryption, and use analytics to detect threats and improve defenses.

Microsoft describes six **foundational pillars** where Zero Trust controls apply: **identities**, **devices**, **applications**, **data**, **infrastructure**, and **networks**. Identity and device signals feed policy decisions that govern access to the other pillars.

## Encryption and hashing

**Encryption** converts readable data into an unreadable form that only someone with the right key can decrypt. There are two main types:

- **Symmetric encryption** uses the same key to encrypt and decrypt.
- **Asymmetric encryption** uses a public and private key pair: data encrypted with one key can be decrypted only with the other.

Encryption is applied to **data at rest** (stored on disks or in databases), **data in transit** (moving across networks, protected by TLS), and **data in use** (being processed in memory, protected by confidential computing).

**Hashing** uses an algorithm to convert input into a fixed-length string called a hash. Hashing is **one-way**: you cannot recover the original from the hash. The same input always produces the same hash, so hashing is used to verify integrity and to store passwords. Passwords are usually **salted**, adding a random value before hashing, so identical passwords produce different hashes and precomputed lookup attacks fail.

## Governance, risk, and compliance (GRC)

- **Governance** is the system of rules, practices, and processes an organization uses to direct and control its activities.
- **Risk management** is identifying, assessing, and responding to threats or events that can affect the organization's objectives.
- **Compliance** is the country, state, or industry laws and regulations an organization must follow, and keeping evidence that it does.

Important compliance concepts include **data residency** (rules about where data is physically stored), **data sovereignty** (data is subject to the laws of the country where it is collected or stored), and **data privacy** (being transparent about collecting, processing, and sharing personal data).

## Real-world scenario

A library moves email to a SaaS service. It no longer patches mail servers, but it still owns user accounts, devices, and mailbox data. It applies Zero Trust: sign-ins are verified with MFA and device compliance; staff get least-privilege roles; and the team assumes breach, monitoring sign-in logs. Patron data is encrypted at rest and in transit. Because a privacy law requires patron data to stay in the country, the library chooses an appropriate data location to meet residency rules.

## Common misconceptions

- *"Moving to SaaS transfers all security to the provider."* Data, devices, and identities stay with the customer.
- *"Hashing is a form of encryption you can reverse."* Hashes are one-way.
- *"Zero Trust means no one is trusted to work."* It means every request is verified.

## Key takeaways

- Shared responsibility shifts with IaaS, PaaS, and SaaS; data, devices, and identities always stay with the customer.
- Defense in depth layers controls from physical to data to protect confidentiality, integrity, and availability.
- Zero Trust: verify explicitly, use least privilege, assume breach, across six pillars.
- Encryption is reversible with keys; hashing is one-way and used for integrity and passwords.
- GRC covers governance, risk management, and compliance, including residency, sovereignty, and privacy.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Zero Trust overview](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview), accessed December 9, 2026.
- [Microsoft Learn: Describe security and compliance concepts](https://learn.microsoft.com/en-us/training/modules/describe-security-concepts-methodologies/), accessed December 9, 2026.
