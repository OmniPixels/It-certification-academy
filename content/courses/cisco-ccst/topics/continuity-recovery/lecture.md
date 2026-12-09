## Learning objectives

By the end of this lesson you should be able to:

- Distinguish business continuity, disaster recovery, and incident response.
- Explain a business impact analysis and the metrics RTO, RPO, MTD, MTTR, and MTBF.
- Compare backup types, the 3-2-1 rule, and immutable and offline backups.
- Compare hot, warm, and cold sites, and describe how plans are tested.

## Keeping the organization running

Fires, floods, power failures, hardware faults, cloud outages, and ransomware all interrupt business. **Business continuity planning (BCP)** asks: how do we keep critical functions running, or restore them quickly, when something goes wrong? **Disaster recovery planning (DRP)** is the IT-focused part of that: how do we restore systems and data? **Incident response** focuses on detecting and handling security incidents. The three overlap. A ransomware attack triggers incident response, may invoke the disaster recovery plan, and tests whether the business can operate during the outage.

## Business impact analysis

A **business impact analysis (BIA)** identifies critical business functions, the systems they depend on, and the impact of losing them over time. It produces recovery targets:

- **Maximum tolerable downtime (MTD):** the longest a function can be unavailable before the damage is unacceptable.
- **Recovery time objective (RTO):** the target time to restore a system after an outage. It must be shorter than the MTD.
- **Recovery point objective (RPO):** the maximum acceptable data loss, measured in time. An RPO of four hours means backups or replication must capture data at least every four hours.
- **Mean time to repair (MTTR):** the average time to fix a failed component.
- **Mean time between failures (MTBF):** the average operating time between failures, a measure of reliability.

![A timeline diagram. On the left, the last good backup is marked. In the middle, a disaster strikes. The gap between the last backup and the disaster is labeled RPO, the data you can afford to lose. To the right, service is restored; the gap between the disaster and restoration is labeled RTO, the time you can afford to be down. A longer bracket labeled MTD marks the maximum tolerable downtime, which must be longer than the RTO. Below, a 3-2-1 backup box shows three copies, two media types, one copy off-site, plus one offline or immutable copy.](/graphics/ccst/continuity-recovery.svg)

Lower RTO and RPO values cost more. Near-zero RPO needs continuous replication; near-zero RTO needs a fully running standby. The BIA lets the business choose targets that match each system's importance.

## Backups

| Backup type | What it copies | Backup speed | Restore |
| --- | --- | --- | --- |
| Full | Everything selected | Slowest | Fastest: one set |
| Incremental | Changes since the last backup of any type | Fastest | Slowest: last full plus every incremental since |
| Differential | Changes since the last full backup | Medium, grows each day | Medium: last full plus latest differential |
| Snapshot | Point-in-time state of a volume or VM | Very fast | Fast, but usually on the same storage |

The **3-2-1 rule** keeps at least **three** copies of data, on **two** different types of media, with **one** copy off-site. Because ransomware deliberately seeks out and encrypts or deletes backups, add at least one **offline** (air-gapped) or **immutable** copy that cannot be changed or deleted for a set period, even by an administrator. This is sometimes called 3-2-1-1-0: one offline or immutable copy, and zero errors when restores are tested.

Encrypt backups, protect backup credentials with MFA and separate accounts, and above all **test restores**. A backup that has never been restored is an assumption, not a recovery plan.

## Redundancy and high availability

Redundancy keeps systems running when components fail:

- **RAID** spreads data across several disks so one disk failure does not cause data loss. RAID is not a backup: deletion, corruption, and ransomware affect every disk at once.
- **Redundant power:** dual power supplies, a **UPS** (uninterruptible power supply) for short outages and clean shutdown, and a **generator** for long ones.
- **Redundant network paths** and internet connections from different providers.
- **Clustering and load balancing** across multiple servers, and **failover** between data centers or cloud regions.

## Recovery sites

| Site | Readiness | Recovery time | Cost |
| --- | --- | --- | --- |
| Hot site | Fully equipped, data replicated, ready to run | Minutes to hours | Highest |
| Warm site | Hardware and connectivity ready; data must be restored | Hours to days | Medium |
| Cold site | Space, power, and cooling only | Days to weeks | Lowest |

Cloud services make it easier to build recovery environments that are started only when needed.

## Testing the plans

Plans that are never tested fail when needed. Common tests, from least to most disruptive:

- **Plan review:** owners read and update the documents.
- **Tabletop exercise:** the team talks through a scenario, such as "ransomware encrypts the file server on a Friday night," to find gaps in roles and steps.
- **Walkthrough or simulation:** teams perform steps without affecting production.
- **Parallel test:** systems are brought up at the recovery site while production keeps running.
- **Full interruption test:** production is actually switched to the recovery site. This is the most realistic and the most risky.

After each test, record lessons learned and update the plan, contact lists, and runbooks.

## Scenario: the clinic file server

A small clinic's file server holds patient letters. The BIA sets an RPO of 4 hours and an RTO of 8 hours. The current setup is a nightly backup to a USB drive that stays plugged into the server. That RPO is 24 hours, not 4, and ransomware would encrypt the USB drive too. The technician proposes hourly snapshots, a nightly backup to an immutable cloud backup service, and a weekly copy to a drive stored off-site. A quarterly restore test confirms files can be recovered within the RTO.

## Common misconceptions

- *"RAID is a backup."* RAID protects against a disk failure, not deletion, corruption, or ransomware.
- *"Our backups succeed every night, so we're fine."* Success messages do not prove that a restore works within the RTO.
- *"BCP is an IT document."* Continuity covers people, facilities, suppliers, and communications as well as technology.

## Key takeaways

- BCP keeps critical functions running; DRP restores IT systems and data.
- The BIA sets MTD, RTO (time to restore), and RPO (acceptable data loss).
- Full, incremental, and differential backups trade backup speed against restore speed.
- Follow 3-2-1 and keep an offline or immutable copy; test restores regularly.
- Hot, warm, and cold sites trade cost against recovery time; test plans with tabletop and live exercises.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), accessed December 9, 2026.
- [CISA #StopRansomware](https://www.cisa.gov/stopransomware), accessed December 9, 2026.
