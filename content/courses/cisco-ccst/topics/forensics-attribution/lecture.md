## Learning objectives

By the end of this lesson you should be able to:

- Explain why evidence must be preserved and handled carefully.
- Apply the order of volatility when collecting evidence.
- Maintain chain of custody and verify integrity with hashes.
- Explain what attribution means and why it is difficult and cautious work.

## Why evidence handling matters

After an incident, the organization may need to understand exactly what happened, prove it to regulators or insurers, take disciplinary action, or support a criminal case. All of these depend on evidence that is complete, unaltered, and handled in a documented way. A well-meaning technician who reboots a server, runs a cleanup tool, or browses through a suspect's files can destroy or taint the very evidence that was needed. Entry-level staff are not expected to perform forensic analysis, but they are expected to **preserve** evidence and avoid damaging it.

## The order of volatility

Some evidence disappears quickly; some lasts for years. Collect the most **volatile** evidence first:

1. **CPU registers and cache**: lost in nanoseconds (rarely collected outside specialist tools).
2. **Memory (RAM)**: running processes, network connections, logged-in users, encryption keys, and malware that never touches the disk. Lost at shutdown.
3. **Network state**: ARP cache, routing tables, active connections.
4. **Temporary files and swap space.**
5. **Disk contents**: files, logs, and the file system.
6. **Remote logs and monitoring data**: SIEM, firewall, and cloud logs, which may roll over after their retention period.
7. **Archived media and backups.**

This is why responders usually **isolate** a compromised machine from the network rather than powering it off. A trained responder can then capture memory before anything else is lost.

![A diagram shows the order of volatility as a staircase descending from left to right, from most volatile to least: CPU and cache, RAM, network state, temporary and swap files, disk, remote logs, and backups. Below, a chain of custody form shows columns for item, date and time, released by, received by, purpose, and hash value, linking each person who handles the evidence.](/graphics/ccst/forensics-attribution.svg)

## Preserving evidence correctly

- **Do not change the original.** Forensic specialists work on **forensic images**, bit-for-bit copies of a drive or memory, and keep the original sealed.
- **Use write blockers** when connecting a seized drive, so the operating system cannot modify it.
- **Hash everything.** Calculate a cryptographic hash, such as SHA-256, of the original and the copy. Matching hashes show the copy is exact; recalculating later shows nothing has changed since.
- **Document as you go.** Record what you saw, what you did, when (with time zone), and why. Photograph screens, cable connections, and the physical scene where relevant.
- **Preserve logs** before they roll over: export them or ask administrators to extend retention.
- **Follow legal holds.** When litigation or an investigation is expected, a **legal hold** requires the organization to keep relevant data, suspending normal deletion schedules.

## Chain of custody

**Chain of custody** is the documented record of everyone who collected, handled, transferred, or stored an item of evidence, with dates, times, and purposes. It shows that the evidence presented later is the same evidence collected, and that no one could have tampered with it unnoticed. A break in the chain, such as an unexplained gap or an undocumented transfer, can make evidence unusable in court.

A chain of custody form typically records the item description and identifier, its hash value, and for each transfer the date and time, who released it, who received it, and why. Evidence is stored in a secured, access-controlled location, often in tamper-evident bags.

## Who does what

Technicians should:

- Recognize that an incident may require evidence preservation.
- Isolate rather than shut down, following the procedure.
- Avoid browsing, copying, or "investigating" beyond their role.
- Record observations and actions with timestamps.
- Hand over to the incident response team or forensic specialists, following the chain of custody.

Analyzing memory, reconstructing timelines, and presenting evidence are specialist tasks, often performed by external forensic firms engaged through legal counsel.

## Attribution

**Attribution** is identifying who is responsible for an attack. It is harder than it looks:

- Attackers route traffic through compromised machines, VPNs, proxies, and anonymity networks, so a source IP address usually identifies the last hop, not the attacker.
- Tools and malware are shared, sold, and copied between groups.
- Skilled groups plant **false flags**, such as code comments in another language, to mislead investigators.

Analysts assess attribution by combining technical evidence (infrastructure, malware code, tactics), intelligence about known groups, and sometimes non-technical information, and they express conclusions with stated **confidence levels** (low, moderate, high). For most organizations, the practical questions are what happened, how, and how to stop it recurring. Public claims about who did it are left to law enforcement and specialists. Never "hack back" against a suspected attacker: it is illegal in most jurisdictions and may hit an innocent, compromised third party.

## Scenario: the departing employee

HR suspects an employee who resigned yesterday copied customer lists to a USB drive. A technician is asked to "check the laptop." The right approach is to stop: this may become a legal matter. The technician secures the laptop without logging in, records its serial number, the time, and who handed it over, places it in a sealed bag, and starts a chain of custody form. The incident response lead arranges a forensic image with a write blocker, hashes it, and preserves endpoint and USB connection logs from the SIEM before they roll over. Analysis is done on the image, not the laptop.

## Common misconceptions

- *"The IP address in the log identifies the attacker."* It usually identifies a relay, VPN, or compromised machine.
- *"It's fine to look around the suspect's files first."* Any change to the original can taint evidence.
- *"Chain of custody only matters for police."* Insurers, regulators, and employment tribunals also rely on documented evidence.

## Key takeaways

- Preserve evidence: isolate, do not power off or clean up without approval.
- Collect in order of volatility: memory and network state before disk and backups.
- Work on forensic images, use write blockers, and verify integrity with hashes.
- Maintain an unbroken chain of custody for every item.
- Attribution is difficult, uncertain, and stated with confidence levels; never hack back.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response](https://csrc.nist.gov/pubs/sp/800/86/final), accessed December 9, 2026.
- [RFC 3227, Guidelines for Evidence Collection and Archiving](https://www.rfc-editor.org/rfc/rfc3227), accessed December 9, 2026.
