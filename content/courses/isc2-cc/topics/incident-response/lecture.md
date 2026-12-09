## Establish who can act

An incident response plan defines roles, escalation, communications, and authority before a disruption. Suppose a branch detects an unauthorized update to patron records. The service desk records the observation and alerts the incident lead. Information owners, operations, legal, and communications teams join according to the plan and the nature of the incident. Use approved channels and avoid making public claims before evidence is reviewed.

## Coordinate containment, recovery and evidence

Determine the likely scope and preserve relevant evidence using data handling policy. Document who collected it, when, and how it was transferred. Containment limits further harm, for example through an authorized action restricting a compromised identity. Eradication addresses the cause, such as removing unauthorized changes or remediating an exposed service. Recovery restores safe business operation and checks for recurring symptoms. These activities can overlap as the team learns more. Record decisions that trade availability for containment.

Follow rules for classification, storage, retention and access when collecting logs or copies of affected data. Collect only what the incident requires. Hand off evidence through an approved channel and record custody. A public AI tool is an inappropriate place to paste confidential evidence outside an approved policy. Even with an approved tool, verify suggested conclusions against primary evidence.

## Exercise before the emergency

A tabletop walks participants through a scenario to test decisions and communications. It can reveal that a notification responsibility was unclear. A technical exercise can test whether staff can actually retrieve clean backups or obtain required logs within the target time. Define scope and safety boundaries, capture findings, name owners and due dates, then retest. A post-incident review asks which conditions made the incident possible and what improvements can reduce recurrence.

## Incident response and learning

```mermaid
flowchart TD
  accTitle: Incident response and learning
  accDescr: A report leads to assessment. Confirmed or suspected harm may require containment before the cause is removed. Restore service with validation. Use the evidence and outcomes to improve the plan.
  R["Report"] --> A["Assess"]
  A --> C["Contain"]
  C --> E["Eradicate cause"]
  E --> V["Recover and verify"]
  V --> L["Review outcomes"]
  L --> P["Update plan"]
```

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-61 Rev. 3, Incident Response Recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final), accessed December 9, 2026.
