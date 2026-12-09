## Learning objectives

By the end of this lesson you should be able to:

- Describe the phases of incident response: preparation, detection and analysis, containment, eradication, recovery, and post-incident activity.
- Identify incident response team roles and the purpose of the plan.
- Preserve evidence with chain of custody.
- Explain how exercises and lessons learned improve readiness.

## Why prepare before an incident

When ransomware strikes at 2 a.m., there is no time to decide who is in charge, who may shut down a server, or who talks to the press. An **incident response plan** defines roles, escalation, communications, and authority before a disruption. A well-rehearsed plan reduces damage, cost, and confusion, and helps meet legal notification duties.

## The incident response lifecycle

NIST's classic lifecycle has four phases that loop: **preparation**; **detection and analysis**; **containment, eradication, and recovery**; and **post-incident activity**. NIST SP 800-61 Rev. 3 now aligns these activities with the Cybersecurity Framework functions (Govern, Identify, Protect, Detect, Respond, Recover), but the same ideas apply.

![A loop diagram of incident response. Preparation leads to detection and analysis, then containment, eradication, and recovery, then post-incident lessons learned, which feeds back into preparation. Beside the containment phase, a chain of custody record lists what was collected, by whom, when, and every handoff. A roles panel lists incident lead, technical responders, information owner, legal, communications, and management.](/graphics/cc/incident-response.svg)

| Phase | Key activities |
| --- | --- |
| **Preparation** | Plan, roles, contact lists, tools, logging, training, exercises |
| **Detection and analysis** | Validate alerts, determine scope and severity, start documentation |
| **Containment** | Limit further harm: isolate devices, disable accounts, block addresses |
| **Eradication** | Remove the cause: malware, unauthorized accounts, exploited weakness |
| **Recovery** | Restore from clean sources, monitor for recurrence, return to normal |
| **Post-incident** | Lessons learned, report, improve controls and plan |

## Establish who can act

Suppose a branch detects an unauthorized update to patron records. The service desk records the observation and alerts the **incident lead**. Information owners, operations, legal, and communications teams join according to the plan and the nature of the incident. A **computer security incident response team (CSIRT)** may lead technical work. Use approved, out-of-band channels if normal email may be compromised, and avoid making public claims before evidence is reviewed. Legal and privacy staff determine whether regulators, partners, or affected people must be notified, and by when.

## Coordinate containment, recovery and evidence

Determine the likely scope and preserve relevant evidence using data handling policy. **Containment** limits further harm, for example through an authorized action restricting a compromised identity or isolating an infected laptop from the network. Short-term containment stops the spread; long-term containment keeps systems usable while a fix is prepared. **Eradication** addresses the cause, such as removing unauthorized changes or remediating an exposed service. **Recovery** restores safe business operation and checks for recurring symptoms. These activities can overlap as the team learns more. Record decisions that trade availability for containment.

**Evidence** must be handled so it stays reliable. Collect volatile data, such as memory and running processes, before powering off where appropriate, since it disappears on shutdown. Document who collected it, when, and how it was transferred: this record is the **chain of custody**. Follow rules for classification, storage, retention, and access when collecting logs or copies of affected data. Collect only what the incident requires. A public AI tool is an inappropriate place to paste confidential evidence outside an approved policy. Even with an approved tool, verify suggested conclusions against primary evidence.

## Classify and prioritize

Not every incident needs the full team at midnight. Plans define **severity levels**, for example low, medium, high, and critical, based on the data and services affected, the number of people involved, and whether the attacker is still active. Severity decides who is called, how quickly, and which leaders are informed. A lost encrypted laptop may be low severity; confirmed theft of patron records is high or critical and may start legal notification clocks. Reassess severity as facts change, and record each change with its reason.

## Exercise before the emergency

A **tabletop** walks participants through a scenario to test decisions and communications. It can reveal that a notification responsibility was unclear. A technical exercise can test whether staff can actually retrieve clean backups or obtain required logs within the target time. Define scope and safety boundaries, capture findings, name owners and due dates, then retest.

A **post-incident review**, held without blame, asks what happened, what went well, which conditions made the incident possible, and what improvements can reduce recurrence. Its actions feed back into preparation.

## Real-world scenario

A staff member reports that files on a shared drive have strange extensions and a ransom note. The incident lead activates the plan. Responders disconnect the affected file server and the staff laptop that encrypted it (containment), and capture the laptop's memory first. Legal starts a notification assessment. The team finds the laptop was infected through a malicious macro, removes the malware and resets the user's credentials (eradication), and restores the share from an immutable backup (recovery). The review leads to blocking macros from the internet and a faster isolation runbook.

## Common misconceptions

- *"Turn the computer off immediately."* Powering off can destroy volatile evidence; follow the plan.
- *"Recovery means the incident is over."* Monitoring for recurrence and lessons learned follow.
- *"Incident response is only IT's job."* Legal, communications, management, and data owners all have roles.

## Key takeaways

- Phases: preparation, detection and analysis, containment, eradication, recovery, post-incident activity.
- The plan defines roles, authority, escalation, and communications in advance.
- Contain to limit harm, eradicate the cause, and recover from clean sources.
- Preserve evidence, starting with volatile data, and maintain chain of custody.
- Exercise the plan and run blameless reviews that drive improvements.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-61 Rev. 3, Incident Response Recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final), accessed December 9, 2026.
- [CISA Cybersecurity Incident and Vulnerability Response Playbooks](https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf), accessed December 9, 2026.
