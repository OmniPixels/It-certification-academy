## Learning objectives

By the end of this lesson you should be able to:

- Describe confidentiality, integrity, and availability, and name the property a given incident threatens.
- Distinguish an asset, a threat, a vulnerability, an exploit, and a risk.
- Explain why risk depends on both likelihood and impact.
- Describe the ethical limits a security technician works within, including authorization, scope, and handling of personal data.

## Why this lesson comes first

Every other topic in this course is a tool for one job: protecting something of value from harm at a cost the organization can accept. Before you can choose a firewall rule, read a log, or respond to malware, you need a shared vocabulary for what you are protecting, what could go wrong, and how bad it would be. Entry-level technicians are often the first people to notice a problem. Describing it accurately ("the patron database is reachable from the guest Wi-Fi") is far more useful than a vague alarm ("the network is insecure").

## The three security goals

**Confidentiality** means information is available only to people and systems authorized to see it. A staff member reading another employee's payroll record without a business reason is a confidentiality failure, even if nothing is changed.

**Integrity** means information and systems are protected from improper change. A ransomware attack that encrypts files, a typo in a firewall rule pushed to every branch, and a forged invoice all damage integrity.

**Availability** means authorized users can reach information and services when they need them. A failed switch, an expired certificate that breaks a website, and a denial-of-service flood all reduce availability.

Real incidents often touch more than one goal. Ransomware usually damages integrity and availability, and modern ransomware groups frequently steal data first, which adds a confidentiality breach. When you report an incident, name every goal that is affected rather than stopping at the first one.

## Assets, threats, vulnerabilities, and risk

These words are used loosely in everyday speech, but the exam and real security work use them precisely.

- An **asset** is anything of value: a database, a laptop, a building, a person's knowledge, or the organization's reputation.
- A **threat** is a potential cause of harm. It can be a person (a criminal, a careless insider), an event (a flood, a power cut), or a failure (a disk wearing out).
- A **vulnerability** is a weakness that a threat could take advantage of. Missing patches, weak passwords, an unlocked server room, and staff who have never been warned about phishing are all vulnerabilities.
- An **exploit** is the method or code that actually takes advantage of a vulnerability.
- **Risk** is the possibility that a threat will use a vulnerability to harm an asset, considered together with how much harm would result.

![A diagram shows a threat on the left and an asset on the right. Between them, a vulnerability is a gap in a protective wall. An arrow labeled exploit passes through the gap. Below, risk is shown as likelihood multiplied by impact, with controls lowering one or both.](/graphics/ccst/security-foundations.svg)

A threat with no matching vulnerability creates little risk. A vulnerability with no realistic threat also creates little risk. Risk grows when a capable threat, an exploitable weakness, and a valuable asset line up.

## Likelihood and impact

Organizations cannot fix everything at once, so they rank risks. Two questions drive the ranking:

1. **Likelihood:** How probable is it that this threat will exploit this vulnerability in a given period? Is the weakness publicly known? Is it reachable from the internet? Are attackers already using it?
2. **Impact:** If it happens, how bad is it? Consider lost money, downtime, legal penalties, safety, and loss of trust.

Many teams score each from 1 to 5 and multiply them to place risks on a matrix. The numbers are estimates, not measurements, but they force a conversation about priorities. A missing patch on an internet-facing web server that stores customer data is likely and high impact. The same missing patch on an isolated training laptop with no sensitive data is lower on both scales.

**Controls** are the safeguards that reduce risk. A control can lower likelihood (patching, multifactor authentication, a locked door) or lower impact (backups, encryption of stored data, an incident response plan). The risk left after controls are applied is called **residual risk**. Some residual risk always remains, and management decides whether it is acceptable.

## Defense in depth

No single control is perfect, so security teams layer them. A laptop might be protected by full-disk encryption, a screen lock, endpoint protection software, host firewall rules, a managed patch schedule, and user training. If one layer fails, another can still stop or limit the attack. When you see an exam question asking how to protect something, an answer that combines independent layers is usually stronger than one that relies on a single product.

## Ethics and the technician's role

Security staff are trusted with powerful access. Ethics is what keeps that access from becoming a threat itself.

- **Work only with authorization.** Scanning a network, testing a password, or reading another person's mailbox requires explicit permission from someone with the authority to grant it. Good intentions do not replace authorization. Testing a system you were not asked to test can be illegal even if you find a real problem.
- **Stay within scope.** An approved vulnerability scan of the staff network does not permit scanning the payment terminals or a partner's systems.
- **Protect what you see.** Troubleshooting often exposes personal or confidential data. Look only at what the task requires, do not copy it, and do not discuss it outside the people who need to know.
- **Report honestly.** If you make a mistake, such as deleting logs or clicking a suspicious link during testing, report it promptly. Hiding errors makes incidents worse.
- **Follow the organization's policies and applicable law.** When the right action is unclear, escalate rather than improvise.

Professional bodies such as ISC2 publish codes of ethics, and most employers have an acceptable use policy and a code of conduct. You are expected to know where these documents are and follow them.

## Scenario: the forgotten file share

A technician at a small clinic notices that a shared folder containing scanned patient forms is readable by every account in the domain, including the guest kiosk account. The asset is the patient data. The vulnerability is the overly broad permission. Plausible threats include a curious visitor at the kiosk or malware running under any user account. Likelihood is moderate because the kiosk is in a public waiting room; impact is high because health data is regulated. The technician should not browse the folder to "see how bad it is." The right action is to record what was observed, report it to the person responsible for the share, and recommend restricting access to the clinical staff group.

## Common misconceptions

- *"A vulnerability is the same as a risk."* A vulnerability is one ingredient. Without a threat and something of value, the risk may be minor.
- *"Encryption solves confidentiality, so we're secure."* Encryption does nothing for availability, and an attacker who steals a valid password can still read encrypted data through the application.
- *"If I find a flaw, I'm allowed to prove it."* Proving a flaw without authorization can break the law and policy. Report it instead.

## Key takeaways

- Confidentiality, integrity, and availability describe what security protects. Name every goal an incident affects.
- Risk combines a threat, a vulnerability, and an asset, and is ranked by likelihood and impact.
- Controls reduce likelihood, impact, or both; residual risk remains and must be accepted by management.
- Layered controls (defense in depth) are stronger than any single product.
- Ethical security work requires authorization, respect for scope, protection of data you encounter, and honest reporting.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), accessed December 9, 2026.
- [NIST SP 800-12 Rev. 1, An Introduction to Information Security](https://csrc.nist.gov/pubs/sp/800/12/r1/final), accessed December 9, 2026.
