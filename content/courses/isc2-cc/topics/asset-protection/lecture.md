## Learning objectives

By the end of this lesson you should be able to:

- Explain why an accurate asset inventory is the foundation of security.
- Describe configuration baselines, hardening, and drift detection.
- Follow a change management process, including emergency changes and rollback.
- Manage patching and end-of-support assets safely.

## You can't protect what you don't know

An organization cannot patch, monitor, or recover a device it does not know exists. The CIS Critical Security Controls place inventory of hardware and software first for this reason. Unknown assets, such as a forgotten test server or a cloud subscription a team created with a credit card, are a common starting point for breaches. This unmanaged technology is often called **shadow IT**.

## Keep inventory useful from purchase through disposal

A useful asset record identifies the device or service, **owner**, location or tenant, sensitivity, version, and support status. Include software, cloud subscriptions, service identities, and AI components such as models or hosted endpoints. An inventory links alerts to business importance and makes it possible to decide who approves changes. Reconcile the register against what is deployed, for example by comparing network scans and device management records, so abandoned resources do not disappear from oversight.

![A lifecycle diagram for an asset: acquire, inventory with owner and sensitivity, configure to a hardened baseline, operate with patching and drift monitoring, change through a controlled process, and retire with credential revocation, media sanitization, and inventory update. A side panel shows the change management steps: request, assess impact and risk, approve, test, implement with a rollback plan, and review. Emergency changes take a faster path but still get a review afterwards.](/graphics/cc/asset-protection.svg)

## Set and maintain a baseline

A **configuration baseline** records the approved state for a class of assets. A workstation baseline may specify supported operating systems, encryption status, approved management settings, and disabled unnecessary services. **Hardening** reduces the attack surface: remove unused software and accounts, change default passwords, close unneeded ports, and apply secure settings from benchmarks such as the CIS Benchmarks.

**Configuration management** keeps settings known and identifies **drift**, where a system no longer matches its baseline. Automated tools can report and correct drift. Treat unauthorized drift as an investigation item before overwriting something the business may depend on.

## Control changes

**Change management** controls how a proposed change is assessed, authorized, tested, deployed, and reviewed. A typical flow:

1. **Request**: describe the change, reason, and affected systems.
2. **Assess**: evaluate impact, risk, and dependencies.
3. **Approve**: a change advisory board (CAB) or delegated approver authorizes it.
4. **Test**: try it in a non-production environment where possible.
5. **Implement**: during an agreed window, with a **rollback** or recovery plan.
6. **Review**: confirm results, update documentation and the baseline.

Emergency changes may have a faster approval path with required follow-up review. Unapproved changes are a frequent cause of outages and a sign of possible compromise.

For example, an AI model update can change behavior even when surrounding software is unchanged. Record the artifact version, deployment settings, test results, and approval. Monitor after release and retain an approved fallback where practical.

## Software and supply chain

Software inventory matters as much as hardware. Track installed applications, versions, and licenses, and use **allow lists** where practical so only approved software runs. Modern applications are built from many third-party components; a **software bill of materials (SBOM)** lists them so that when a flaw is announced in a common library, the organization can quickly find every affected system. Buy from reputable sources, verify downloads with signatures or hashes, and remove software that is no longer needed.

## Patch management

**Patching** fixes known vulnerabilities. A patch process inventories what needs updates, prioritizes by severity and exposure (an internet-facing system with an actively exploited flaw comes first), tests where practical, deploys within agreed time frames, and verifies success. Patching is itself a change and follows change management, often with pre-approved standard changes for routine updates.

## Plan for end of support

**End of life** or end of vendor support reduces access to fixes and assistance. Confirm the dates and support terms, then replace the asset or use a formally accepted time-limited exception with compensating safeguards, such as isolation. On retirement, transfer needed records, revoke credentials, sanitize media, and update the inventory. Confirm that scheduled jobs and monitoring have been removed so retirement does not leave hidden operational dependencies.

## Real-world scenario

A vulnerability scan finds a server nobody recognizes. The inventory has no record of it. Investigation shows it was set up three years ago for a reading program, then forgotten; its operating system is out of support. The asset is assigned an owner, who confirms nothing depends on it. Following change management, it is shut down, its disk is sanitized, and its credentials are revoked. The team adds a monthly reconciliation between scan results and the inventory.

## Common misconceptions

- *"Inventory is an accounting task."* It underpins patching, monitoring, response, and recovery.
- *"Emergency changes don't need documentation."* They need a faster approval and a review afterwards.
- *"Unsupported systems are fine if they still work."* They no longer receive security fixes.

## Key takeaways

- Inventory every asset, including software, cloud, identities, and AI components, with an owner.
- Harden to a baseline and monitor for drift.
- Change management: request, assess, approve, test, implement with rollback, review.
- Patch by risk priority and verify results.
- Replace or isolate end-of-support assets; retire with revocation, sanitization, and inventory updates.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-128, Security-Focused Configuration Management](https://csrc.nist.gov/pubs/sp/800/128/upd1/final), accessed December 9, 2026.
- [CIS Critical Security Controls](https://www.cisecurity.org/controls), accessed December 9, 2026.
