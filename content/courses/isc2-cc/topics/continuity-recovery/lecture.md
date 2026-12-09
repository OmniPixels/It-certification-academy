## Learning objectives

By the end of this lesson you should be able to:

- Distinguish business continuity (BC) from disaster recovery (DR) and incident response.
- Use a business impact analysis to set RTO and RPO targets.
- Describe redundancy for power, network, storage, servers, and sites, and its limits.
- Explain why recovery must be tested and how continuity and recovery records are reconciled.

## Keep the service usable

**Business continuity (BC)** keeps important activities operating through disruption. **Disaster recovery (DR)** restores technology and data needed to support those activities. **Incident response** deals with the security event itself. During a library network outage, a supervised manual checkout process is a continuity measure. Rebuilding the checkout server and restoring its database are recovery tasks. After service returns, reconcile the manual transactions against the restored system.

A continuity plan covers more than technology: people (who is available, who is in charge), facilities, suppliers, and communication with staff and the public. The DR plan is the technical part that restores systems in the right order.

## Set recovery targets

A **business impact analysis (BIA)** identifies critical services, their dependencies, and how disruption affects them over time. It produces recovery targets:

- The **recovery time objective (RTO)** is the target time to restore a service after disruption.
- The **recovery point objective (RPO)** is the maximum tolerable data loss measured in time.
- The **maximum tolerable downtime (MTD)** is the longest the service can be unavailable before the harm becomes unacceptable; the RTO must fit inside it.

If checkout must return in two hours and can lose at most fifteen minutes of transactions, the team needs evidence that both targets can be met. A backup every night cannot on its own support the fifteen-minute RPO.

## Redundancy: removing single points of failure

**Redundancy** provides an alternate component or path so that one failure does not stop the service. A **single point of failure** is any component whose loss stops everything.

![A diagram of a redundant library service. Two internet connections from different providers feed two firewalls. Two switches connect to two application servers behind a load balancer. Storage uses RAID across several disks. Power comes from two supplies, a UPS, and a generator. A separate recovery site in another region holds replicated data and an immutable backup copy. Labels warn that the two servers in the same building still share a building risk, and that replication can copy corruption.](/graphics/cc/continuity-recovery.svg)

| Layer | Redundancy examples |
| --- | --- |
| Power | Dual power supplies, UPS for short outages, generator for long ones |
| Network | Two internet providers, redundant switches and firewalls, diverse cable paths |
| Storage | RAID across multiple disks, replicated storage |
| Servers | Clusters and load-balanced pools so one server can fail without an outage |
| Site | A secondary data center or cloud region; hot, warm, or cold recovery sites |
| People | Cross-trained staff and documented procedures, so no single person is critical |

Redundancy has limits. Two servers in the same building can help with a server failure and still share a building power risk. A separate recovery environment can reduce that shared dependency. Live replication can preserve recent data but may also propagate corruption or ransomware encryption instantly. **High availability** keeps a service running through component failures; **backups** let you go back in time. You need both.

## Choose redundancy and recovery together

Retain separate recovery copies, including at least one offline or immutable copy, test their restoration, and include the credentials, network routes, and external services needed to restore operations. A backup that cannot be restored because the only administrator password was stored on the failed server is not a working recovery plan.

An AI-backed search service also depends on model and configuration versions, source datasets, and the processing pipeline. A current model can become less useful as the population or data changes. Define quality checks and a fallback workflow. Recovery can involve returning to a known version, then validating outputs on representative cases before resuming full use.

## Restore service and reconcile records

```mermaid
flowchart TD
  accTitle: Restore service and reconcile records
  accDescr: A service disruption starts two tracks. Continuity runs an approved manual checkout. Technical recovery restores and validates the database. Once the service is safe, reconcile manual checkout records with the recovered system.
  O["Service disruption"] --> C["Continuity: manual checkout"]
  O --> D["Recovery: restore and validate data"]
  C --> R["Reconcile transactions"]
  D --> R
```

## Test the plans

Plans are tested through **tabletop exercises** (talking through a scenario), **walkthroughs**, **simulations**, **parallel tests** (bringing up the recovery site alongside production), and **full interruption tests** (switching production to recovery). Each test should produce lessons learned and updated documents. Staff turnover, new systems, and supplier changes quickly make untested plans obsolete.

## Real-world scenario

The library's BIA rates checkout as critical (RTO two hours, RPO fifteen minutes) and the public event calendar as low (RTO two days, RPO one day). The checkout database replicates to a cloud region and takes immutable snapshots every fifteen minutes; the calendar uses nightly backups. A quarterly tabletop exercise walks through a branch power cut, and twice a year the team restores the checkout database to the recovery site and times it. The last test took ninety minutes, inside the RTO.

## Common misconceptions

- *"Redundancy replaces backups."* Redundant systems faithfully copy mistakes and corruption; backups provide earlier versions.
- *"DR and BC are the same."* BC keeps the business working; DR restores the technology.
- *"A successful backup job proves we can recover."* Only a tested restore proves it.

## Key takeaways

- BC keeps activities going; DR restores technology; incident response handles the security event.
- The BIA sets MTD, RTO (time to restore), and RPO (acceptable data loss).
- Redundancy removes single points of failure across power, network, storage, servers, sites, and people.
- Redundancy and replication do not replace separate, tested, offline or immutable backups.
- Test plans regularly and reconcile continuity records with restored systems.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-34 Rev. 1, Contingency Planning Guide](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), accessed December 9, 2026.
- [Ready.gov Business Continuity Plan](https://www.ready.gov/business-continuity-plan), accessed December 9, 2026.
