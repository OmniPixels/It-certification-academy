## Learning objectives

By the end of this lesson you should be able to:

- Describe Azure datacenters, regions, region pairs, and sovereign regions.
- Explain how availability zones improve resilience.
- Describe resources, resource groups, subscriptions, and management groups.
- Explain the management hierarchy and how settings are inherited.

## Physical infrastructure

Azure runs in **datacenters** around the world: facilities with racks of servers, dedicated power, cooling, and networking. Customers do not choose individual datacenters. Instead, datacenters are grouped into larger units.

A **region** is a geographical area containing at least one, and often several, datacenters that are close together and connected by a low-latency network. When you deploy a resource, you usually pick a region, such as East US or West Europe. Choose regions near your users for performance, and in locations that meet data residency rules. Some services and VM sizes are available only in certain regions, and some services, such as Microsoft Entra ID, are global and not tied to a region.

![A diagram has two halves. The left shows physical infrastructure: a geography containing a region pair, each region containing three availability zones, and each zone containing one or more datacenters with independent power, cooling, and networking. The right shows the management hierarchy: a root management group, child management groups for departments, subscriptions under them, resource groups inside subscriptions, and resources such as a virtual machine, a storage account, and a database inside resource groups. An arrow notes that policies and access assigned higher up are inherited below.](/graphics/az/azure-architecture.svg)

## Availability zones

**Availability zones** are physically separate datacenters, or groups of datacenters, within a region. Each zone has independent power, cooling, and networking, so a failure in one zone does not take down the others. Zones are connected by high-speed private fiber. Regions that support zones have a minimum of three.

You can use zones in two main ways:

- **Zonal services:** you pin a resource, such as a VM, to a specific zone, and deploy copies in other zones.
- **Zone-redundant services:** the platform automatically replicates across zones, as with zone-redundant storage or databases.

Not every region supports availability zones, and not every service supports them.

## Region pairs

Most regions are paired with another region in the same geography, typically at least 300 miles away. **Region pairs** help with disaster recovery: some services replicate automatically to the paired region, platform updates are rolled out to one region of a pair at a time, and if there is a broad outage, one region in every pair is prioritized for recovery. Data generally stays within the same geography for residency purposes. Some newer regions have no pair and rely on availability zones instead.

## Sovereign regions

**Sovereign regions** are instances of Azure isolated from the main public cloud, for compliance or legal reasons. Examples include **Azure Government** regions for US government agencies and their partners, operated by screened US personnel, and Azure operated by 21Vianet in China, where a local company operates the datacenters.

## Resources and resource groups

A **resource** is the basic building block: a virtual machine, virtual network, storage account, database, and so on. Every resource must be placed in exactly one **resource group**, a logical container for resources you want to manage together.

- A resource can belong to only one resource group at a time, though it can be moved.
- Resource groups cannot be nested.
- Deleting a resource group deletes everything inside it, which makes it easy to remove a whole project's environment.
- Access control and policies applied to a resource group apply to its resources.

Group resources by lifecycle (for example, everything for one application) or by management need.

## Subscriptions

A **subscription** is a unit of management, billing, and scale. Resource groups live in subscriptions. A subscription links to an Azure account and acts as:

- A **billing boundary:** you get separate invoices and cost reports per subscription.
- An **access control boundary:** you can apply different access policies to each subscription.

Organizations often create separate subscriptions for environments (development, test, production), for departments, or to stay within subscription limits.

## Management groups

**Management groups** organize subscriptions. You can apply Azure Policy and access control at the management group level, and every subscription beneath it inherits those settings. Management groups can be nested to build a hierarchy that reflects the organization, with up to six levels below the root. A single directory can contain up to 10,000 management groups.

## The hierarchy

The full hierarchy, from top to bottom, is **management groups → subscriptions → resource groups → resources**. Settings and permissions flow downward. If the IT department assigns a policy at a management group that only allows resources in European regions, every subscription and resource below inherits it.

## Real-world scenario

A library consortium creates a root management group with child groups for "Branches" and "Central IT." Each branch gets its own subscription so its costs appear separately. Inside each subscription, a resource group holds the branch's website resources, so the team can manage and delete them together. A policy at the root allows only European regions. Critical services run across three availability zones in West Europe, with backups replicated to the paired region.

## Common misconceptions

- *"A region is a single datacenter."* Regions often contain many datacenters.
- *"Resource groups can contain other resource groups."* They cannot be nested.
- *"Policies must be set on every resource."* Settings at higher levels are inherited.

## Key takeaways

- Datacenters group into regions; regions group into geographies.
- Availability zones are separate locations inside a region with independent power, cooling, and networking.
- Region pairs support disaster recovery; sovereign regions serve government and legal isolation needs.
- Resources live in resource groups, which live in subscriptions, which are organized by management groups.
- Policies and access assigned higher in the hierarchy are inherited below.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [What are availability zones?](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview), accessed December 9, 2026.
- [Azure management groups overview](https://learn.microsoft.com/en-us/azure/governance/management-groups/overview), accessed December 9, 2026.
