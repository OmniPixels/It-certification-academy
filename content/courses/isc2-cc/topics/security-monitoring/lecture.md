## Learning objectives

By the end of this lesson you should be able to:

- Distinguish events, alerts, and incidents.
- Describe what to log, how to protect logs, and why time synchronization matters.
- Explain how a SIEM and a security operations center (SOC) triage alerts.
- Use threat intelligence and MITRE ATT&CK in context, without overreacting to single indicators.

## Turn events into evidence

An **event** is any observable occurrence. A record of a failed staff sign-in is a security event. An **alert** is a notification that some events may need attention. An **incident** is an event or set of events that actually harms, or threatens, confidentiality, integrity, or availability, or violates policy. Many failed sign-ins followed by a successful sign-in from an unfamiliar device may warrant investigation.

Collect identity, endpoint, network, cloud, and application events that support practical detection use cases. Preserve useful timestamps, actors, affected resources, outcomes, and correlation identifiers. Protect log access and retention, and synchronize clocks, for example with NTP, so analysts can relate events from different systems. Logs that attackers can delete, or that are kept only a few days, may be gone when an investigation needs them.

![A monitoring pipeline: log sources such as sign-ins, endpoints, firewalls, cloud, and applications send events to a SIEM, which normalizes and correlates them, adds threat intelligence, and creates alerts. A SOC analyst triages each alert by credibility, asset importance, scope, and impact, then closes it as a false positive, tunes the rule, or escalates it to an incident. A loop back from the analyst to the sources says improve detections.](/graphics/cc/security-monitoring.svg)

## What good logging looks like

| Question a log should answer | Example fields |
| --- | --- |
| Who? | User or service identity, source IP, device |
| What? | Action, such as sign-in, file read, permission change |
| Where? | System, application, resource |
| When? | Synchronized timestamp with time zone |
| Outcome? | Success or failure, error code |

Avoid logging secrets such as passwords or full card numbers. Store logs centrally, restrict who can change them, and keep them for the period your policy and obligations require.

## Triage consistently

A **security information and event management (SIEM)** system centralizes records and can correlate events into alerts. A **security operations center (SOC)** is the team, internal or outsourced, that monitors and responds. **Triage** asks whether the signal is credible, what it affects, and how urgently action is needed. Look at confidence, asset importance, scope, and potential impact. A block at an edge device can be routine. A confirmed unauthorized change to a current borrower record demands more attention. Duplicate alerts can share an incident ticket without losing the underlying evidence.

Alerts can be **true positives** (real problems), **false positives** (benign activity flagged as bad), or missed attacks, which are **false negatives**. Too many false positives cause **alert fatigue**, where analysts start to ignore alerts, so tuning detection rules is part of the job. **SOAR** (security orchestration, automation, and response) tools can automate repetitive steps, such as enriching an alert with asset data.

AI-assisted grouping can make repetitive alerts easier to handle. Review which facts the tool correlated. A suggested explanation is a hypothesis to verify, especially when it would lead to disabling an account or stopping a branch service. Record why the priority was chosen and when to reassess it.

## Use intelligence in context

Threat actors can include financially motivated criminals, insiders, activists (hacktivists), nation-state espionage groups, or opportunists. Different motivations affect what they pursue, but do not infer identity from one indicator. **Cyber threat intelligence** adds assessed context about relevant actors, behaviors, and **indicators of compromise (IoCs)**, such as malicious IP addresses, domains, and file hashes. A shared address may have innocent users. Compare intelligence with local evidence and time ranges before blocking.

A framework such as **MITRE ATT&CK** helps describe observed adversary tactics and techniques consistently and identify detection gaps. Use it to organize findings and communicate what is known.

## Real-world scenario

The SIEM raises an alert: a librarian's account had 40 failed sign-ins from overseas, then one success. The analyst checks: the success came from the librarian's usual laptop at the branch, and MFA was completed. The failures match a password-spraying campaign in current threat intelligence, against many accounts. The analyst confirms the successful sign-in is legitimate, blocks the attacking addresses, checks other accounts for successes from those addresses, and documents the triage decision.

## Building detections

Detections are rules or analytics that turn events into alerts. Good detections start from a realistic threat, such as password spraying or a new administrator account created outside working hours, and map it to the log sources that would show it. Each detection should have an owner, a documented response step, and a test, for example by safely simulating the behavior and checking that an alert appears. Review detections after incidents and exercises: if the SOC learned about an attack from a phone call instead of an alert, a detection gap exists.

## Common misconceptions

- *"Every alert is an incident."* Most alerts need triage; only some confirm harm or policy violation.
- *"Log everything forever."* Collect what supports detection and investigation, and follow retention rules.
- *"One bad IP proves who attacked us."* Indicators need corroboration; attribution is hard.

## Key takeaways

- Events are occurrences, alerts call for attention, and incidents involve actual or threatened harm.
- Log who, what, where, when, and outcome with synchronized clocks; protect and retain logs.
- A SIEM centralizes and correlates; the SOC triages by credibility, asset value, scope, and impact.
- Tune detections to reduce false positives and alert fatigue.
- Use threat intelligence and ATT&CK to add context, then verify against local evidence.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-92 Rev. 1 (draft), Cybersecurity Log Management Planning Guide](https://csrc.nist.gov/pubs/sp/800/92/r1/ipd), accessed December 9, 2026.
- [MITRE ATT&CK](https://attack.mitre.org/), accessed December 9, 2026.
