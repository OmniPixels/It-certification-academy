## Learning objectives

By the end of this lesson you should be able to:

- Describe the phases of the incident response lifecycle.
- Explain the purpose of an incident response plan, playbooks, and the incident response team.
- Apply containment, eradication, and recovery steps in the right order.
- Run a lessons-learned review and use it to improve.

## Why a lifecycle

Incidents are stressful and confusing. People under pressure skip steps, destroy evidence, or fix symptoms while the attacker stays inside. A defined lifecycle gives everyone the same map. The widely used NIST model describes four phases: **preparation**; **detection and analysis**; **containment, eradication, and recovery**; and **post-incident activity**. NIST's current guidance (SP 800-61 Revision 3) aligns these with the Cybersecurity Framework's Govern, Identify, Protect, Detect, Respond, and Recover functions, but the underlying steps are the same, and many organizations describe them as six steps: preparation, identification, containment, eradication, recovery, and lessons learned.

![A cycle diagram shows the incident response lifecycle. Preparation leads to detection and analysis, which leads to containment, eradication, and recovery, which leads to post-incident lessons learned. An arrow from lessons learned returns to preparation, and a shorter loop from containment returns to detection and analysis as new evidence emerges.](/graphics/ccst/incident-response.svg)

## Phase 1: Preparation

Most of an incident response happens before the incident. Preparation includes:

- An **incident response plan (IRP)** approved by leadership: scope, definitions, severity levels, roles, and communication rules.
- An **incident response team** (sometimes called a CSIRT) with named members and backups, including technical staff, management, legal, communications, and HR.
- **Playbooks** or runbooks: step-by-step procedures for common incident types such as phishing, ransomware, lost devices, and account compromise.
- **Contact lists**, including after-hours numbers, vendors, insurers, and law enforcement, stored where they can be reached if systems are down.
- **Tools and access**: logging and SIEM, EDR with isolation capability, forensic tools, clean "jump" laptops, and tested backups.
- **Training and exercises**, such as tabletop exercises, so people know their roles.

## Phase 2: Detection and analysis

Incidents are detected through alerts, user reports, partners, or even attackers announcing themselves. Analysts confirm whether an incident is real, determine its **scope** (which systems, accounts, and data), assess **severity**, and start an **incident record** with a timeline. They identify indicators of compromise and look for the same indicators elsewhere. Throughout, they preserve evidence and document every action.

## Phase 3: Containment, eradication, and recovery

**Containment** limits the damage and stops the spread.

- **Short-term containment:** isolate infected hosts, block malicious IPs and domains, disable compromised accounts or revoke sessions.
- **Long-term containment:** temporary fixes that let the business keep running, such as moving a service behind a VPN, while the full cleanup is prepared.

Containment decisions balance evidence, business impact, and the risk of tipping off the attacker. Pulling the plug on one host too early can cause an attacker to switch to other footholds; waiting too long can let ransomware spread. The incident lead makes the call.

**Eradication** removes the cause: delete malware and persistence mechanisms, close the exploited vulnerability, reset compromised credentials (including service accounts and, where needed, Kerberos and API keys), and reimage systems that cannot be trusted. Eradication should be done across all affected systems at once, so the attacker cannot reinfect cleaned ones from those not yet cleaned.

**Recovery** restores normal operations: restore systems from known-good images and clean backups, return them to production in a controlled way, and **monitor closely** for signs of the attacker returning. Business owners confirm that systems work correctly before the incident is closed.

## Phase 4: Post-incident activity

Within a few days of closing, hold a **lessons-learned** meeting (also called an after-action review or post-mortem). It is **blameless**: the goal is to improve the system, not punish individuals. Ask:

- What happened, and when? Build the final timeline.
- How was it detected? How could it be detected sooner?
- What worked well? What slowed us down?
- What was the root cause, and is it fixed?
- What should change in controls, playbooks, training, or tools?

Produce a written **incident report** and track the improvement actions to completion. Record metrics such as **mean time to detect (MTTD)** and **mean time to respond (MTTR)** to measure progress over time. Feed the lessons back into preparation.

## Roles for an entry-level technician

You might be the person who notices the first sign, takes a user's report, isolates a laptop following a playbook, gathers logs, reimages a machine, or restores files. In every role: follow the playbook, document your actions with timestamps, preserve evidence, communicate through the defined channels, and escalate anything outside your authority.

## Scenario: phishing to account takeover

**Detection:** At 09:12 a user reports a suspicious "shared document" email; the SIEM shows two staff members entered credentials on the linked site. **Analysis:** Sign-in logs show one account accessed from an unfamiliar country at 09:25 and a new mail-forwarding rule created. Severity: High. **Containment:** The team revokes sessions, resets both passwords, removes the forwarding rule, blocks the phishing domain at the email gateway and DNS filter, and purges the email from all mailboxes. **Eradication:** They check for other rules, OAuth app consents, and MFA devices added by the attacker, and remove them. **Recovery:** The accounts are restored with phishing-resistant MFA and monitored for a week. **Lessons learned:** The review finds the email bypassed filtering because of a newly registered domain. Actions include tightening domain-age filtering, rolling out phishing-resistant MFA to all staff, and updating the account-compromise playbook.

## Common misconceptions

- *"Incident response starts when the alert fires."* Preparation determines how well the response goes.
- *"Contain everything immediately, no matter what."* Containment must be coordinated to avoid tipping off attackers or causing unnecessary outages.
- *"Lessons learned is about finding who to blame."* Blameless reviews surface the real causes and lead to lasting fixes.

## Key takeaways

- The lifecycle: preparation; detection and analysis; containment, eradication, and recovery; post-incident activity.
- Preparation needs an approved plan, a team, playbooks, contact lists, tools, and exercises.
- Contain to stop spread, eradicate the root cause everywhere at once, then recover and monitor.
- Hold blameless lessons-learned reviews, write a report, and track improvement actions.
- Technicians follow playbooks, document with timestamps, preserve evidence, and escalate.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management](https://csrc.nist.gov/pubs/sp/800/61/r3/final), accessed December 9, 2026.
- [CISA Cybersecurity Incident and Vulnerability Response Playbooks](https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks), accessed December 9, 2026.
