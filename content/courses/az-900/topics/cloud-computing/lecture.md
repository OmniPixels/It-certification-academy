## Learning objectives

By the end of this lesson you should be able to:

- Define cloud computing and explain the shared responsibility model.
- Compare public, private, and hybrid cloud models and choose one for a scenario.
- Describe the consumption-based model and compare capital and operational expenditure.
- Compare pay-as-you-go, reserved, and savings plan pricing, and describe serverless.

## Define what is being rented

**Cloud computing** is the delivery of computing services, such as servers, storage, databases, networking, software, and analytics, over the internet. Instead of buying and running its own data center, an organization rents what it needs, when it needs it. A library can create temporary compute for digitizing an archive, add storage as the job grows, and release compute after the scan finishes.

## Shared responsibility

In a traditional on-premises data center, the organization is responsible for everything: the building, power, hardware, operating systems, applications, and data. In the cloud, responsibilities are **shared** between Microsoft and the customer.

![A diagram compares on-premises, IaaS, PaaS, and SaaS. Rows from the bottom are physical data center, physical network, physical hosts, operating system, network controls, applications, identity and directory, accounts and devices, and information and data. In on-premises, the customer owns all rows. In IaaS, Microsoft owns the physical rows. In PaaS, Microsoft also owns the operating system. In SaaS, Microsoft owns most rows. Information and data, devices, and accounts and identities stay with the customer in every model.](/graphics/az/cloud-computing.svg)

- Microsoft is always responsible for the **physical** data center, physical network, and physical hosts.
- The customer is always responsible for **information and data**, **devices** (mobile and PCs) that access the cloud, and **accounts and identities**.
- The responsibility for operating systems, network controls, applications, and identity infrastructure **shifts** depending on the service model (IaaS, PaaS, or SaaS).

With a virtual machine, the customer usually manages the guest operating system and its patches. A finished hosted application usually leaves less infrastructure under customer control, but data and access are still the customer's job.

## Select a deployment model

- **Public cloud** is built, controlled, and maintained by a third-party provider such as Microsoft. Anyone can buy services. It offers no capital expenditure to scale up, quick provisioning, and pay-for-what-you-use pricing. It can suit a public catalog that needs fast expansion.
- **Private cloud** is used by a single organization. It can be hosted in the organization's own data center or by a third party. It gives the most control but requires the organization to buy and maintain hardware. It can suit strict requirements for organizational control.
- **Hybrid cloud** combines public and private clouds and lets them work together. A library may keep a local records system and operate a public search service in Azure with a controlled connection to approved records. Hybrid suits organizations that must keep some data on premises but want cloud flexibility.
- **Multi-cloud** uses more than one public cloud provider. **Azure Arc** helps manage resources across on-premises, multi-cloud, and Azure environments, and **Azure VMware Solution** runs VMware workloads in Azure.

Compare requirements for latency, residency, regulation, operations, access, and scale before choosing.

## Predict costs from actual usage

Traditional IT requires **capital expenditure (CapEx)**: a large, up-front payment for physical infrastructure that is then depreciated over time. Cloud computing uses **operational expenditure (OpEx)**: paying for services as you consume them, with no up-front cost. The **consumption-based model** means you pay only for what you use, such as compute time, storage capacity, or requests, and you stop paying when you stop using it. A low compute bill can still accompany substantial storage or data transfer charges, so monitor all of them.

| Pricing option | How it works | Good for |
| --- | --- | --- |
| **Pay-as-you-go** | Pay per second, hour, or unit used; no commitment | Variable, short-term, or unpredictable workloads |
| **Reserved instances** | Commit to one or three years for a specific resource for a large discount | Steady, predictable workloads |
| **Savings plan** | Commit to a fixed hourly spend across eligible compute services | Steady spend across changing resource types |
| **Spot** | Use spare capacity at a deep discount; can be evicted | Interruptible batch jobs |

## Serverless

**Serverless** shifts server management, and much of the scaling, to the provider. You don't provision or manage servers; you deploy code or logic, and you are typically billed only when it runs. A function triggered by an uploaded scan can create a thumbnail and stop when work finishes. **Azure Functions** and **Azure Logic Apps** are serverless services. Execution limits vary by plan. Code, permissions, and data remain customer concerns. An occasional job is a strong fit; a constant workload deserves a cost comparison with other hosting options.

## Real-world scenario

A regional library plans to digitize 200,000 photographs over six months. Buying servers would mean CapEx for equipment that sits idle afterward. Instead, it uses pay-as-you-go virtual machines during the project, stores images in Azure Storage, and triggers an Azure Function to create thumbnails on upload. After the project, it deletes the VMs and keeps only the storage, which it pays for monthly. Its catalog database, which runs constantly, moves to a one-year reservation for a lower price.

## Common misconceptions

- *"In the cloud, Microsoft is responsible for my data."* Data, devices, and identities are always the customer's responsibility.
- *"Private cloud must be in my own building."* A third party can host it for one organization.
- *"Serverless means there are no servers."* Servers exist; the provider manages them.

## Key takeaways

- Cloud computing delivers IT services over the internet on demand.
- Shared responsibility: Microsoft owns physical infrastructure; customers always own data, devices, and identities.
- Public, private, and hybrid clouds differ in ownership, control, and flexibility.
- The consumption model replaces CapEx with OpEx; pricing includes pay-as-you-go, reservations, savings plans, and spot.
- Serverless runs code without managing servers, billed per execution.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Microsoft Learn: Describe cloud computing](https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/), accessed December 9, 2026.
- [Shared responsibility in the cloud](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility), accessed December 9, 2026.
