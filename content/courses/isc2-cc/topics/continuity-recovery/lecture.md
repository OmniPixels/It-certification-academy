## Keep the service usable

Business continuity (BC) keeps important activities operating through disruption. Disaster recovery (DR) restores technology and data needed to support those activities. During a library network outage, a supervised manual checkout process is a continuity measure. Rebuilding the checkout server and restoring its database are recovery tasks. After service returns, reconcile the manual transactions against the restored system.

## Set recovery targets

A business impact analysis identifies dependencies and how disruption affects services over time. The recovery time objective (RTO) is the target time to restore a service after disruption. The recovery point objective (RPO) is the maximum tolerable data loss measured in time. If checkout must return in two hours and can lose at most fifteen minutes of transactions, the team needs evidence that both targets can be met. A backup every night cannot on its own support the fifteen-minute RPO.

## Choose redundancy and recovery together

Redundancy provides an alternate component or path. Two servers in the same building can help with a server failure and still share a building power risk. A separate recovery environment can reduce that shared dependency. Live replication can preserve recent data but may also propagate corruption. Retain separate recovery copies, test their restoration, and include the credentials, network routes, and external services needed to restore operations.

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

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
