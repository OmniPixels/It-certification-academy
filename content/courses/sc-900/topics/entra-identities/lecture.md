## Identify the principals behind access

Microsoft Entra ID provides cloud directory and identity services for organizations and applications. A tenant represents an organization’s directory boundary. Users can include internal members and invited collaborators. Groups can organize access or simplify administration. Devices also have identity representations that can help inform access policy. For sensitive resources, confirm that identity membership and permissions are current.

## Separate workloads from people

A workload such as a nightly reporting application needs an identity of its own. Application registrations describe applications and can be represented in a tenant by a service principal. A managed identity is a service principal of a special type managed for a supported Azure resource, so the workload can obtain tokens without storing a manually rotated secret in application code. It still needs appropriate permissions. The identity should have only the storage or application access it requires, and ownership should be visible.

## Connect existing directories carefully

Hybrid identity connects an on-premises directory and cloud identity environment. Supported Microsoft tools can synchronize selected information from Active Directory Domain Services to Entra ID. Password hash synchronization, pass-through authentication and federation are different ways sign-in can be implemented for hybrid users. Choose based on requirements, dependencies and recovery procedures. Do not assume a cloud service account or all local attributes follow the same lifecycle as synchronized staff identities.

Consider a library with a local domain for workstations and Entra ID for cloud mail. Staff can use a coherent identity across environments when configured. The identity administrator must understand which source is authoritative, when attribute changes sync, and how account disablement affects each sign-in path. Test how an access change propagates and how administrators recover if the local connection is unavailable.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra), accessed December 9, 2026.
