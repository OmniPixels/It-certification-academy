## Learning objectives

By the end of this lesson you should be able to:

- Describe the purpose of Microsoft Purview in Azure.
- Describe Azure Policy, policy definitions, initiatives, and effects.
- Describe resource locks and the difference between Delete and ReadOnly locks.
- Distinguish what Policy, locks, and RBAC each control.

## Why governance matters

As more teams deploy resources, it becomes easy to lose control: resources appear in unapproved regions, storage accounts are left open to the internet, required tags are missing, and someone accidentally deletes a production database. **Governance** tools let an organization set rules once and apply them everywhere, so teams can move quickly while staying within agreed limits.

![A diagram shows three governance tools around a set of Azure resources. Azure Policy checks configuration rules, such as allowed regions and required tags, and can deny, audit, append, or remediate. Resource locks protect against accidental changes: a Delete lock allows changes but prevents deletion, and a ReadOnly lock prevents both changes and deletion. Microsoft Purview sits across on-premises, multi-cloud, and SaaS data, mapping and classifying data, tracking lineage, and showing where sensitive data lives. A note says RBAC decides who can act, Policy decides what configurations are allowed, and locks prevent accidental deletion or change.](/graphics/az/azure-governance.svg)

## Azure Policy

**Azure Policy** helps enforce organizational standards and assess compliance at scale. It evaluates resources against rules and reports which are compliant, and it can prevent noncompliant resources from being created.

Key concepts:

- **Policy definition:** a rule, such as "Allowed locations," "Require a tag and its value," "Allowed virtual machine SKUs," or "Storage accounts should disable public network access." Azure provides many built-in definitions, and you can write custom ones.
- **Initiative:** a group of related policy definitions managed together, such as a set of rules supporting a regulatory standard. Defender for Cloud uses initiatives to measure security posture.
- **Assignment:** applying a policy or initiative to a **scope**: a management group, subscription, or resource group. Child scopes inherit the assignment. You can exclude specific scopes.
- **Effects:** what happens when a resource doesn't comply. Common effects include **Deny** (block the request), **Audit** (allow but flag as noncompliant), **Append** or **Modify** (add or change properties, such as tags), and **DeployIfNotExists** (deploy a related resource, such as a monitoring agent).

Azure Policy can also **remediate** existing noncompliant resources, for example adding a missing tag, and it integrates with Azure DevOps to check compliance before deployment.

Policy is different from RBAC. **RBAC** controls **who** can perform actions. **Policy** controls **what** resource configurations are allowed, regardless of who requests them. Even a subscription Owner is blocked by a Deny policy.

## Resource locks

**Resource locks** prevent resources from being accidentally deleted or changed. Even with the right RBAC permissions, a lock blocks the action until the lock is removed. Locks can be applied to a subscription, resource group, or individual resource, and they are inherited by child resources.

There are two lock types:

| Lock type | Can read? | Can modify? | Can delete? |
| --- | --- | --- | --- |
| **Delete** (CanNotDelete) | Yes | Yes | No |
| **ReadOnly** | Yes | No | No |

To delete or change a locked resource, an authorized user must first remove the lock, which is a deliberate extra step. Only users with permission to manage locks, such as Owner or User Access Administrator, can do so. ReadOnly locks can have side effects: for example, a ReadOnly lock on a storage account can block listing keys, which some tools need.

## Microsoft Purview

**Microsoft Purview** is a family of data governance, risk, and compliance solutions that gives a unified view of an organization's data across **on-premises, multi-cloud, and SaaS** sources. In Azure, Purview helps you:

- **Discover and map data:** automatically scan data sources, such as Azure Storage, Azure SQL, and on-premises SQL Server, to build an up-to-date **data map**.
- **Classify sensitive data:** identify data types such as personal information or financial records.
- **Track lineage:** see where data came from and how it moves and changes.
- **Catalog data** so users can find trustworthy datasets.

Purview's risk and compliance capabilities also integrate with Microsoft 365 for data loss prevention, information protection, and auditing. Its broad purpose is to help organizations know their data and govern it responsibly.

## Real-world scenario

The library consortium assigns an initiative at the root management group: allowed locations limited to two European regions, a required `Branch` tag, and an audit for storage accounts that allow public access. A branch technician tries to create a VM in the US and is denied. The production catalog database has a Delete lock, so when a script mistakenly targets its resource group for cleanup, the deletion fails. Purview scans the consortium's storage accounts and on-premises SQL servers and shows where patron personal data is stored, helping the privacy officer answer a regulator's question.

## Common misconceptions

- *"Owners can ignore Azure Policy."* Deny effects apply to everyone.
- *"A Delete lock prevents changes."* It prevents deletion only; ReadOnly also prevents changes.
- *"Purview only covers Azure."* It spans on-premises, multi-cloud, and SaaS data.

## Key takeaways

- Azure Policy enforces and audits resource configuration rules at scale using definitions, initiatives, and effects.
- Policy assignments at higher scopes are inherited; Deny blocks even Owners.
- RBAC decides who can act; Policy decides what configurations are allowed.
- Resource locks (Delete or ReadOnly) prevent accidental deletion or change until removed.
- Microsoft Purview maps, classifies, and governs data across on-premises, multi-cloud, and SaaS.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [What is Azure Policy?](https://learn.microsoft.com/en-us/azure/governance/policy/overview), accessed December 9, 2026.
- [Lock your resources to protect your infrastructure](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources), accessed December 9, 2026.
