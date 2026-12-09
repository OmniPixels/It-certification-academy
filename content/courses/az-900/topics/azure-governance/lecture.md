## Decide what type of rule is needed

Azure RBAC governs which actions a user or service identity can carry out. Azure Policy evaluates whether resource configurations comply with organizational rules. A policy can, depending on the effect, audit an existing configuration, deny some noncompliant creation requests, or support remediation. Assign policies to the scopes that should follow them. Group related definitions into an initiative. Evaluate existing resources separately and track exceptions.

## Protect critical resources from unintended operations

A management lock can prevent deletion or read/write changes at its scope even for identities that otherwise have permission to perform those management operations. A CanNotDelete lock permits reading and modification but protects against deletion. A ReadOnly lock restricts management changes as well. Locks can inherit to resources below their scope. Verify effects on service operations and on tooling that may depend on management API actions. Management locks generally apply to control-plane operations, not every operation on stored data.

## Govern what data the tenant holds

Microsoft Purview offers capabilities for discovering, classifying and governing data, as well as security and compliance functions across supported sources. In an Azure scenario, a team can use supported catalog and scanning features to identify where important data resides and who owns it. Permissions and integrations between Purview, the source and its catalog matter. Discovery provides visibility. Use appropriate policy and access controls to enforce handling decisions.

For a library moving document scans to Azure, use policy to require approved deployment locations, a delete lock for a critical resource when appropriate, and Purview to discover and classify supported data. Test each control against the behavior you intend. These products address different objects and different kinds of governance.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Policy overview](https://learn.microsoft.com/en-us/azure/governance/policy/overview), accessed December 9, 2026.
