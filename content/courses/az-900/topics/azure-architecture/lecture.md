## Place a service in Azure

A datacenter houses physical equipment. An Azure region is a geographic area containing connected datacenters. An availability zone is a physically separate group of datacenters within a region, with independent infrastructure such as power, cooling, and networking. Select a service and SKU that actually support zonal or zone-redundant deployment. An application deployed to one zone does not become resilient to a zonal outage just because the region has several zones.

Some regions are paired for specified platform purposes. Check the documented behavior for the chosen service. A region pair does not automatically replicate an application, and not every Azure region is paired. Sovereign regions are separate environments designed for particular jurisdictional or government requirements, with distinct access and service availability considerations. Check eligibility and data residency before planning.

## Organize who owns deployments

An Azure resource is a manageable item such as a storage account. A resource group is a logical container for resources, typically grouped by a shared lifecycle. A resource belongs to one resource group at a time. The group's metadata location can be separate from the geographical location of resources inside it. Deleting a resource group can delete its contained resources, so group by what should be managed as a unit.

Subscriptions group resource groups and provide a billing, quota and management boundary. Management groups organize subscriptions for governance above them. An organization can apply governance rules at a management group so multiple subscriptions inherit the policy. The hierarchy runs from management groups through subscriptions and resource groups down to individual resources. Choose appropriate scopes instead of giving broad access for a narrow task.

## Apply the hierarchy

A library can use separate subscriptions for production and training. Both can inherit an approved-region policy from a management group. The production app and its database can share a resource group when the team maintains their lifecycle together. Resilience for that application still requires explicit service choices across appropriate zones or regions.

## Azure management scopes

```mermaid
flowchart TD
  accTitle: Azure management scopes
  accDescr: A management group contains subscriptions. A subscription contains resource groups. Each resource group contains individual resources. Governance can inherit downward across appropriate scopes.
  M["Management group"] --> S["Subscription"]
  S --> G["Resource group"]
  G --> R["Resource"]
```

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure regions](https://learn.microsoft.com/en-us/azure/reliability/regions-list), accessed December 9, 2026.
- [Azure Resource Manager overview](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview), accessed December 9, 2026.
