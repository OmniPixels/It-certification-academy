## Govern access over time

Microsoft Entra ID Governance helps organizations manage access as identities join, change roles and leave. Entitlement management can organize resources and access policies into access packages. Lifecycle workflows can automate supported identity lifecycle steps. Access reviews ask designated reviewers whether users or guests should retain specific access. Decide whether completed reviews will apply decisions automatically and check exceptions.

A partner librarian may need time-limited access to a shared collaboration space. Define an owner, approval path and expiration. Review that guest access periodically. Removing the collaboration permission and disabling the guest identity can be separate decisions. Confirm which action the workflow performs.

## Use privilege when it is needed

Privileged Identity Management (PIM) can make users eligible to activate privileged roles for a limited time. Depending on configuration, activation can require justification, MFA or approval. Eligible assignment and active assignment mean different things. Monitor who used the role, when it was activated and whether duration was appropriate. Prefer narrowly scoped roles, and consider carefully managed emergency access for service continuity.

## Investigate identity risk

Microsoft Entra ID Protection identifies identity-related risk signals such as unusual sign-in behavior or possible credential compromise. A sign-in risk addresses a particular authentication event. User risk addresses the likelihood that the identity itself is compromised. Use sign-in logs and corroborating evidence, and evaluate supported Conditional Access integrations for risk response. An identity risk finding, an expired entitlement and a privilege activation request belong to different workflows, even when they concern one account.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview), accessed December 9, 2026.
