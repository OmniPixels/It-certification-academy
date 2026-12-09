## Understand the incident boundary

Extended detection and response (XDR) correlates signals across supported security products into an incident that analysts can investigate. Microsoft Defender XDR can relate evidence from endpoints, messages, identities and cloud apps. The Microsoft Defender portal provides a central interface for supported incidents, hunting and security tasks. Product data and response actions depend on tenant licensing, permissions and onboarding.

## Identify where each signal originates

Microsoft Defender for Office 365 protects supported email and collaboration workloads, including controls for malicious links and attachments where configured. Defender for Endpoint helps protect devices and offers endpoint detection and response capabilities. Defender for Identity uses supported identity signals to help detect suspicious activity in environments such as Active Directory. Defender for Cloud Apps provides cloud app discovery, visibility, and app governance or session capabilities where supported.

Defender Vulnerability Management inventories weaknesses and supports remediation prioritization for covered devices and software. Microsoft Threat Intelligence capabilities provide context about threat actors, indicators and infrastructure to aid investigation. Threat intelligence data improves context and should be checked against the organization's own evidence. Defender for Cloud concerns posture and workload protection across cloud environments. Its role differs from cloud application visibility provided by Defender for Cloud Apps.

## Walk through a library incident

A staff member receives a message with a malicious attachment. The email system records its delivery and any action taken. Endpoint telemetry records unusual activity on the workstation. Identity telemetry may show related account activity. XDR can correlate available signals to support a single investigation. Analysts review which entities are affected and consider response actions available to them. They also identify which software weaknesses should be fixed through vulnerability management. Retain supporting evidence and verify that each data source provided events during the relevant time.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender), accessed December 9, 2026.
