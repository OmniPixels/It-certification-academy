## Learning objectives

By the end of this lesson you should be able to:

- Explain what threat intelligence is and distinguish strategic, operational, and tactical intelligence.
- Identify common intelligence sources and indicators of compromise (IoCs).
- Use frameworks such as MITRE ATT&CK and the Cyber Kill Chain to describe attacker behavior.
- Evaluate intelligence for reliability and share it responsibly using the Traffic Light Protocol.

## What threat intelligence is

**Threat intelligence** is information about threats that has been collected, analyzed, and put into context so that someone can make a better decision. A raw list of 10,000 suspicious IP addresses is data. Knowing that a ransomware group targeting healthcare is exploiting a specific VPN flaw this month, and that your clinic runs that VPN, is intelligence. Good intelligence is **relevant**, **timely**, **accurate**, and **actionable**.

## Levels of intelligence

| Level | Audience | Example | Typical use |
| --- | --- | --- | --- |
| Strategic | Executives, board | "Ransomware against regional healthcare rose sharply this year." | Budget, risk priorities |
| Operational | Security managers, IR leads | "Group X gains access through phishing and then a VPN exploit." | Planning defenses and response |
| Tactical | SOC analysts, technicians | File hashes, malicious domains, IP addresses, detection rules | Blocking and detecting specific activity |

## Indicators of compromise

**Indicators of compromise (IoCs)** are observable artifacts that suggest malicious activity:

- File hashes (for example, a SHA-256 of a malware sample)
- Malicious IP addresses and domain names
- URLs used for phishing or malware delivery
- Email sender addresses and subject lines
- Registry keys, file paths, or scheduled task names created by malware

IoCs are useful but **short-lived**. Attackers change IP addresses, domains, and file hashes easily. The "Pyramid of Pain" model points out that hashes and IPs are trivial for attackers to change, while their **tactics, techniques, and procedures (TTPs)**, which describe how they operate, are much harder to change. Detecting behavior gives longer-lasting protection.

**Indicators of attack (IoAs)** focus on behavior in progress, such as a Word document spawning PowerShell, rather than specific artifacts.

![A diagram shows intelligence flowing from sources on the left into an analysis step and then to actions on the right. Sources include vendor feeds, ISACs, government advisories such as CISA, open-source intelligence, and internal incidents. Analysis asks if it is relevant, reliable, and timely. Actions include block indicators, hunt for activity, patch exposed systems, and brief leadership. Below, the pyramid of pain shows hashes and IP addresses at the easy bottom and TTPs at the hard top.](/graphics/ccst/threat-intelligence.svg)

## Sources of intelligence

- **Open-source intelligence (OSINT):** public reports, blogs, vulnerability advisories, and news.
- **Government sources:** CISA advisories and the Known Exploited Vulnerabilities catalog, national CERTs.
- **Industry sharing groups:** **ISACs** (Information Sharing and Analysis Centers) for sectors such as finance, health, and energy.
- **Commercial feeds** from security vendors, often built into firewalls, EDR, and email filters.
- **Internal intelligence:** your own incidents, logs, and alerts, often the most relevant source of all.

Formats such as **STIX** (a structured language for describing threat information) and **TAXII** (a protocol for exchanging it) let tools share intelligence automatically.

## Frameworks for describing attacks

The **Cyber Kill Chain** describes an intrusion as stages: reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives. Breaking the chain at any stage stops the attack.

**MITRE ATT&CK** is a detailed, freely available knowledge base of real-world attacker **tactics** (the goal, such as Initial Access, Persistence, or Exfiltration) and **techniques** (how, such as phishing or scheduled tasks). Teams use ATT&CK to map which techniques they can detect, find gaps, and describe incidents in a common language.

## Using intelligence well

1. **Define requirements.** What decisions do you need to make? A small business may only need sector advisories and automated blocklists.
2. **Evaluate reliability.** Consider the source's track record and how the information was obtained. Corroborate important claims.
3. **Check relevance.** An advisory about software you do not run needs no action beyond noting it.
4. **Act.** Block indicators, hunt for signs of past activity in logs, patch exposed systems, and update detections.
5. **Feed back.** Record what was useful so sources can be tuned.

Be careful with automated blocking. An overly broad indicator, such as a cloud provider's shared IP address, can block legitimate services. Test and age out old indicators.

## Sharing responsibly

Sharing helps the whole community, but intelligence can contain sensitive details about victims or ongoing investigations. The **Traffic Light Protocol (TLP)** labels how widely information may be shared:

| Label | Sharing allowed |
| --- | --- |
| TLP:RED | Named recipients only, not further |
| TLP:AMBER | Recipient's organization and its clients on a need-to-know basis (TLP:AMBER+STRICT: organization only) |
| TLP:GREEN | The wider community, but not publicly |
| TLP:CLEAR | No restrictions; may be published |

Respect TLP labels, remove personal data and confidential details before sharing your own findings, and follow your organization's approval process.

## Scenario: the sector advisory

A regional health ISAC sends a TLP:AMBER advisory: a ransomware group is exploiting a remote-access appliance and lists four IP addresses, two domains, and a file hash. The clinic's technician confirms the clinic uses that appliance, checks that the patch is installed, adds the indicators to the firewall and EDR blocklists, and searches 30 days of firewall and DNS logs for connections to the listed addresses. Nothing is found. The technician shares the result with the security lead but does not post the advisory on the public team chat, which includes outside contractors, because AMBER limits distribution.

## Common misconceptions

- *"More feeds means better security."* Unfiltered feeds create noise and false positives. Relevance matters more than volume.
- *"Blocking IoCs is enough."* Attackers rotate indicators quickly; behavior-based detection lasts longer.
- *"All intelligence can be shared freely."* TLP and confidentiality obligations limit distribution.

## Key takeaways

- Threat intelligence is analyzed, contextual information that supports decisions.
- Strategic, operational, and tactical intelligence serve different audiences.
- IoCs such as hashes, IPs, and domains are useful but short-lived; TTPs are harder for attackers to change.
- MITRE ATT&CK and the Cyber Kill Chain give a common language for attacker behavior.
- Evaluate reliability and relevance before acting, and follow TLP when sharing.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-150, Guide to Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final), accessed December 9, 2026.
- [MITRE ATT&CK](https://attack.mitre.org/), accessed December 9, 2026.
