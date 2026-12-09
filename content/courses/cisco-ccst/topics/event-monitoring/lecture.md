## Learning objectives

By the end of this lesson you should be able to:

- Distinguish an event, an alert, and an incident.
- Describe how a security operations center (SOC) monitors with SIEM, EDR, and network tools.
- Triage alerts as true or false positives and assign severity.
- Escalate correctly, with the right information, through the right channel.

## Events, alerts, and incidents

- An **event** is any observable occurrence: a sign-in, a file opened, a firewall connection. Networks produce millions every day.
- An **alert** is a notification that an event, or a pattern of events, matches a rule that might indicate a problem.
- An **incident** is a confirmed or strongly suspected violation of security policy, or a threat to confidentiality, integrity, or availability, that needs a response.

Most events are harmless. Most alerts turn out to be benign. The job of monitoring is to find the few that matter, quickly, without drowning in noise.

## Who monitors and with what

A **security operations center (SOC)** is the team that monitors, triages, and responds. Many small organizations use a **managed security service provider (MSSP)** or **managed detection and response (MDR)** service instead of running their own SOC. SOC work is often tiered: Tier 1 analysts triage alerts, Tier 2 investigates deeper, and Tier 3 handles complex incidents and threat hunting.

Key tools:

- **SIEM** (security information and event management) collects logs from many sources, correlates them, and raises alerts based on rules.
- **EDR/XDR** watches endpoint behavior and, for XDR, combines endpoint, email, identity, and cloud signals.
- **IDS/IPS** and **network detection and response (NDR)** inspect traffic for attack patterns and anomalies.
- **NetFlow** or IPFIX records summarize who talked to whom, when, and how much, without capturing full packet contents.
- **Full packet capture** records complete traffic for detailed analysis, at a large storage cost.
- **SOAR** (security orchestration, automation, and response) automates repetitive steps, such as enriching an alert with threat intelligence or isolating a device.

![A funnel diagram. At the top, millions of events from logs, endpoints, network, and cloud. The SIEM filters them into hundreds of alerts. Triage separates false positives and benign activity from true positives. A few become incidents, which are escalated with a severity rating to the incident response team. A side panel lists triage questions: what happened, which asset and user, is it real, how severe, is it spreading.](/graphics/ccst/event-monitoring.svg)

## Triage

**Triage** decides quickly whether an alert is real and how urgent it is. Useful questions:

1. **What happened?** Read the alert rule and the underlying events.
2. **Which asset and which user?** A domain controller or the finance director's laptop matters more than a lab VM.
3. **Is it real?** Look for corroboration in other logs. Check whether the activity matches a known change, a scheduled scan, or a legitimate tool.
4. **How severe is it?** Consider impact and spread.
5. **Is it still happening?**

Outcomes:

- **True positive:** a real malicious or policy-violating event. Escalate or respond.
- **False positive:** the alert fired but nothing bad happened. Close it, and tune the rule if it fires repeatedly.
- **Benign true positive:** the detection was correct, but the activity was authorized, such as an approved penetration test.
- A **false negative** is never seen in the queue: it is an attack that produced no alert. Regular rule reviews and threat hunting try to find them.

**Alert fatigue** is a real risk. When analysts face thousands of low-quality alerts, they start ignoring them and miss real attacks. Tuning rules, suppressing known-benign noise, and automating enrichment keep the queue manageable.

## Severity levels

Organizations define severity levels so everyone responds consistently. A typical scheme:

| Severity | Example | Expected response |
| --- | --- | --- |
| Critical | Active ransomware spreading; confirmed breach of regulated data | Immediate, around the clock, leadership notified |
| High | Confirmed compromise of a single server or privileged account | Within an hour |
| Medium | Malware blocked on one workstation; suspicious but contained activity | Same business day |
| Low | Policy violation with no evident harm | Routine queue |

## Escalating well

Escalation means passing an issue to someone with more authority, skill, or access. Escalate when the issue exceeds your role, when it meets defined severity criteria, or when you are unsure. It is better to escalate something that turns out to be minor than to sit on a real incident.

A good escalation includes:

- What was observed, with timestamps (and time zone) and the alert ID.
- Affected hosts, IP addresses, users, and data.
- What you checked and what you found.
- Any action already taken, such as isolating a device.
- Your severity assessment and why.

Use the **channel** in the incident response plan, such as the on-call phone number, ticket queue, or a dedicated chat channel. If you suspect email or chat accounts are compromised, use an **out-of-band** method such as a phone call. Keep a record in the ticket so others can follow the timeline.

## Continuous improvement

Monitoring improves through feedback. After each true positive, ask what detected it and how it could be detected sooner. After a run of false positives, tune or retire the rule. **Threat hunting** proactively searches for attacks that did not trigger alerts, often guided by threat intelligence and MITRE ATT&CK techniques.

## Scenario: the 2 a.m. alert

The SIEM raises an alert at 02:07: "Impossible travel: user j.chen signed in from Toronto and from Lagos within 20 minutes." The Tier 1 analyst checks: the Toronto sign-in came from a managed laptop; the Lagos sign-in used a browser on an unknown device, passed MFA through an approved push, and is now creating an inbox rule that forwards mail externally. That corroborates a compromised account, likely through MFA fatigue. The analyst rates it High, disables the session and account according to the runbook, and escalates by phone to the on-call incident lead with the alert ID, timestamps, IPs, and actions taken.

## Common misconceptions

- *"Every alert is an incident."* Most alerts are benign; triage decides which are incidents.
- *"More rules mean better detection."* Noisy rules cause alert fatigue and hide real attacks.
- *"Escalating minor issues wastes time."* Escalating early is safer than missing a real incident.

## Key takeaways

- Events are occurrences, alerts flag possible problems, incidents need a response.
- SOCs use SIEM, EDR/XDR, IDS/NDR, NetFlow, and SOAR.
- Triage determines true or false positives, impact, and urgency; tune rules to prevent alert fatigue.
- Assign severity consistently and escalate with complete, timestamped information.
- Use the defined channel, and an out-of-band channel if normal communications may be compromised.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management](https://csrc.nist.gov/pubs/sp/800/61/r3/final), accessed December 9, 2026.
- [NIST SP 800-92, Guide to Computer Security Log Management](https://csrc.nist.gov/pubs/sp/800/92/final), accessed December 9, 2026.
