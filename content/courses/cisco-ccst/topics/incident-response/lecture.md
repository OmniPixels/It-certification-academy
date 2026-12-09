## Learning objectives

Explain the principles behind run an incident response, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A compromised staff account may have accessed the library checkout system.

## Core concepts

Policy sets authority and responsibilities. The incident response plan coordinates roles, communication, and priorities. Procedures describe repeatable actions for common cases. Prepare before incidents, detect and analyze activity, contain harm, remove its cause, recover safely, and review what happened. These activities may overlap as the evidence develops.

## Work through the scenario

Preserve records and establish what the account did before closing the case. Revoke compromised access under the approved playbook, investigate residual access, repair the underlying issue, and monitor recovery. A review should assign concrete improvements and owners. Cisco's outline refers to the familiar NIST lifecycle; current NIST guidance also integrates incident response into broader risk management.

## Follow the incident through response

```mermaid
flowchart LR
  accTitle: Account incident response sequence
  accDescr: Prepare the playbook before the incident. Analyze the alert and contain access. Remove the cause, recover the account, and review the findings to improve preparation.
  P["Prepare"] --> A["Analyze"]
  A --> C["Contain"]
  C --> E["Remove cause"]
  E --> R["Recover"]
  R --> L["Learn"]
  L --> P
```

The sequence is a planning aid. New evidence can send the team back to analysis while containment or recovery work continues.

## Exam focus and key takeaways

Containment limits harm while eradication addresses the conditions that could let the incident continue.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
