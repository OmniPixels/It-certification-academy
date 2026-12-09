## Evaluate the context of a sign-in

Conditional Access in Microsoft Entra is a policy engine. It can consider assignments and conditions such as user or group, application, device state, location and risk where supported. A matching policy can block access, require a grant control such as MFA or compliant device, or apply an applicable session control. Scope policies deliberately. Check applicable licenses and prepare emergency access before broad enforcement.

Suppose staff can access the internal checkout application only from compliant devices or after satisfying stronger sign-in requirements. Define the exact grant rules and test both permitted and denied paths with pilot users. Report-only mode can provide a view of how a policy would evaluate without enforcing the configured controls. Review results before relying on a policy in production.

## Assign administration at the right scope

Microsoft Entra roles grant permissions for directory administration. Examples include roles for user management or security reading. Azure RBAC assigns permissions for Azure resources, such as managing virtual machines or viewing a resource group. Both are role-based systems, but the governed scopes and role definitions differ. Assign only the role and scope needed by the task and review privileged memberships.

## Diagnose two similar errors

A staff member signs into Entra but cannot change tenant settings. Check whether the account has a directory role that authorizes the action. A staff member blocked before reaching the application may be hitting Conditional Access. Inspect sign-in records, affected application, policy result and resource permissions. Cooperating controls can produce a similar message to the user while requiring different remediation.

## Context and role decisions

```mermaid
flowchart TD
  accTitle: Context and role decisions
  accDescr: Conditional Access first evaluates the sign-in context. If the required controls are met and the sign-in is allowed, the target service still checks the role or permissions for the requested operation.
  S["Sign-in attempt"] --> P{"Policy allows access?"}
  P -->|No| B["Block sign-in"]
  P -->|Yes| A{"Operation authorized?"}
  A -->|No| D["Deny operation"]
  A -->|Yes| G["Allow operation"]
```

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Conditional Access overview](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview), accessed December 9, 2026.
