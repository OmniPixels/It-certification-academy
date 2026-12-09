## Collect evidence across services

A security information and event management system (SIEM) brings together logs and detections from multiple sources. Microsoft Sentinel can use data connectors and supported telemetry sources to monitor cloud and on-premises systems. A connector establishes ingestion or access. Verify which fields, time ranges, and event types are present. Collect only what is needed for planned detection and investigations, with appropriate retention and permissions.

## From logs to an incident

Analytics rules use defined logic to detect suspicious patterns. Sentinel can group related alerts into an incident with associated evidence. An analyst checks entity context, timelines and supporting records before deciding scope and severity. Hunting is a proactive search for evidence that existing detections may not cover. Workbooks can summarize activity for analysts. An isolated signal such as unusual sign-in geography is a lead that should be compared with known VPN paths and device evidence.

## Automate routine response safely

Security orchestration, automation and response (SOAR) coordinates actions and workflows across security systems. In Sentinel, automation rules and playbooks built with supported workflow services can triage incidents, send authorized notifications or gather evidence. A playbook should have explicit permissions and safe conditions. An action that blocks an account or isolates a device may require review or confidence thresholds to avoid harming operations. Track failures, and ensure an analyst can intervene.

A library can connect identity and endpoint logs, correlate a sign-in alert with unusual workstation activity and then open an incident. A playbook can collect additional context and route the incident to the right owner. The owner establishes evidence before making a disruptive containment decision.

## From security events to response

```mermaid
flowchart TD
  accTitle: From security events to response
  accDescr: Identity and endpoint events feed detections. Related alerts can become an incident. An analyst checks evidence, and an authorized workflow can carry out defined response steps.
  I["Identity events"] --> A["Detections"]
  E["Endpoint events"] --> A
  A --> N["Incident with evidence"]
  N --> T["Analyst triage"]
  T --> W["Approved response workflow"]
```

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Sentinel overview](https://learn.microsoft.com/en-us/azure/sentinel/overview), accessed December 9, 2026.
