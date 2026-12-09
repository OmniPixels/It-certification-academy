## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Purview Insider Risk Management and its workflow.
- Describe the purpose and stages of eDiscovery in Microsoft Purview.
- Describe Microsoft Purview Audit and the differences between Audit (Standard) and Audit (Premium).
- Choose the right Purview solution for an investigation scenario.

## Investigating risk from the inside

Not every threat comes from outside attackers. People inside an organization can leak, steal, or misuse data, sometimes on purpose and sometimes by accident. Organizations also have legal duties: when litigation, a regulator's request, or an internal investigation starts, they must find and preserve relevant content and show who did what. Microsoft Purview provides three solutions for this work: **Insider Risk Management**, **eDiscovery**, and **Audit**.

![A diagram has three panels. Insider Risk Management shows a workflow of policies, alerts, triage, investigate, and action, with example indicators such as a departing employee downloading many files, copying to USB, or uploading to personal cloud storage, and a note that user names are pseudonymized by default. eDiscovery shows a case with custodians, a legal hold that preserves mailboxes and sites, a search, a review set where content is analyzed, tagged, and deduplicated, and an export to legal counsel. Audit shows a searchable log of user and admin activities such as file accessed, mail item accessed, and role assigned; Audit Standard keeps records for 180 days, while Audit Premium adds longer retention up to ten years and intelligent insights such as MailItemsAccessed.](/graphics/sc/purview-investigation.svg)

## Insider Risk Management

**Microsoft Purview Insider Risk Management** helps minimize internal risks by enabling organizations to **detect, investigate, and act on** malicious and inadvertent activities. It uses machine learning and signals from Microsoft 365, Entra ID, Defender for Endpoint, and HR connectors to spot risky patterns. Common scenarios include:

- **Data theft by departing users:** an employee who has resigned downloads large numbers of files before leaving.
- **Data leaks**, both accidental oversharing and malicious leaks of sensitive data.
- **Security policy violations**, such as installing malware or disabling security tools.
- **Risky browser usage** and risky AI usage.

Insider Risk Management follows a workflow:

- **Policies:** created from predefined **templates** such as "Data theft by departing users," with conditions and indicators that define which activities count as risky.
- **Alerts:** generated automatically when activities match policy conditions, with a severity level.
- **Triage:** reviewers assess alerts and decide whether to confirm them as cases or dismiss them.
- **Investigate:** cases give a detailed view, including a **user activity** timeline and **content explorer** of files involved.
- **Action:** send a **notice** reminding the user of policy (often enough for accidental cases), escalate to eDiscovery for a legal investigation, or resolve the case.

**Privacy** is built in. User names are **pseudonymized** by default, access is controlled by role-based permissions, and audit logs record reviewer activity. This balances investigation needs with employee trust. Related solutions include **Communication Compliance**, which detects inappropriate messages such as harassment or sharing sensitive information in Teams and email.

## eDiscovery

**Electronic discovery (eDiscovery)** is the process of identifying and delivering electronic information that can be used as **evidence in legal cases**. Microsoft Purview eDiscovery lets you search for content in Exchange Online, OneDrive, SharePoint, Teams, Microsoft 365 Groups, and Viva Engage. Organizations use it to:

- Respond to **litigation** and **regulatory requests**.
- Run **internal investigations**, such as HR or fraud cases.
- Fulfil **data subject requests** under privacy laws.

An eDiscovery workflow usually works inside a **case**:

- **Add custodians and data sources:** people of interest and their mailboxes, OneDrive accounts, and sites.
- **Place a legal hold:** preserve content so it can't be permanently deleted while the case is open, even if users delete it.
- **Search:** use keywords, conditions, and date ranges to find relevant content.
- **Review set:** add results to a review set where you can **analyze** content with near-duplicate detection, email threading, and themes; **tag** items; and apply redaction.
- **Export:** export relevant content for legal counsel or a third party.

Purview eDiscovery combines the earlier Content search, eDiscovery (Standard), and eDiscovery (Premium) capabilities into a unified experience. Premium features, such as custodian management, review sets with advanced analytics, and predictive coding, require higher licensing.

## Audit

**Microsoft Purview Audit** helps organizations respond to security events, forensic investigations, internal investigations, and compliance obligations. Thousands of user and administrator operations across Microsoft 365 services are captured, recorded, and retained in the organization's **unified audit log**. Examples include a file being accessed or shared, a mailbox rule created, a user signing in, or an admin role being assigned.

There are two tiers:

- **Audit (Standard):** turned on by default for most organizations. It lets you **search** the audit log, filter by date, user, activity, and file, and **export** results. Records are retained for **180 days** by default.
- **Audit (Premium):** builds on Standard with **longer retention**: one year by default for Exchange, SharePoint, and Entra records, and up to **ten years** with an add-on license. You can create **custom audit log retention policies**. It also adds **intelligent insights** such as the **MailItemsAccessed** event, which helps determine whether an attacker read specific emails after a breach, and higher-bandwidth access to the Office 365 Management Activity API.

Audit records are evidence. They help answer "who did what, when, and from where?" after an incident.

## Choosing the right tool

- To **detect** risky behavior by staff over time, use **Insider Risk Management**.
- To **preserve and collect** content for a legal case, use **eDiscovery** with a legal hold.
- To find **who performed an action** and when, search **Audit**.

These often work together: an insider risk case can be escalated to eDiscovery, and auditors use Audit records as evidence.

## Real-world scenario

A library employee hands in their resignation. An HR connector signals the departure date, and the "Data theft by departing users" policy raises an alert when the employee downloads 2,000 patron records and copies them to USB. A reviewer, seeing a pseudonymized name, confirms a case, reviews the activity timeline, and escalates. Legal opens an eDiscovery case, places a hold on the employee's mailbox and OneDrive, and searches for the patron files. An investigator searches Audit to confirm exactly which files were accessed and shared, and when. The evidence goes to counsel.

## Common misconceptions

- *"Insider Risk Management shows reviewers everyone's real names immediately."* Names are pseudonymized by default.
- *"Deleting a file removes it from an eDiscovery case."* A legal hold preserves content even after users delete it.
- *"Audit keeps records forever by default."* Standard keeps 180 days; Premium extends retention.

## Key takeaways

- Insider Risk Management detects, investigates, and acts on risky internal activity through policies, alerts, triage, investigation, and action.
- Privacy controls such as pseudonymization are built into insider risk investigations.
- eDiscovery finds and preserves content for legal cases using cases, custodians, holds, searches, review sets, and export.
- Audit records user and admin activities; Standard keeps 180 days, Premium adds longer retention and intelligent insights.
- Use the right tool: detect behavior, preserve evidence, or prove who did what.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Learn about Insider Risk Management](https://learn.microsoft.com/en-us/purview/insider-risk-management), accessed December 9, 2026.
- [Learn about eDiscovery](https://learn.microsoft.com/en-us/purview/edisc), accessed December 9, 2026.
- [Learn about auditing solutions in Microsoft Purview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview), accessed December 9, 2026.
