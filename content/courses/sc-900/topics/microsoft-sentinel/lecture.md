## Learning objectives

By the end of this lesson you should be able to:

- Define security information and event management (SIEM) and security orchestration, automation, and response (SOAR).
- Describe how Microsoft Sentinel collects data with connectors.
- Describe Sentinel's threat detection: analytics rules, incidents, and threat intelligence.
- Describe investigation, hunting, workbooks, and automation with playbooks.

## SIEM and SOAR

A **security information and event management (SIEM)** system collects data from across an organization, including infrastructure, software, and resources, and analyzes it to find correlations and anomalies. It generates alerts and incidents, and stores data for investigation and compliance. In short, a SIEM answers "what is happening, and is it a threat?"

A **security orchestration, automation, and response (SOAR)** system takes alerts from many sources, such as a SIEM, and triggers **action-driven automated workflows** and processes to run security tasks that mitigate the issue. For example, it can automatically disable a compromised user, isolate a device, or open a ticket. SOAR answers "what should we do about it, quickly and consistently?"

Combining SIEM and SOAR helps a security operations center (SOC) handle huge volumes of data with limited staff.

## Microsoft Sentinel

**Microsoft Sentinel** is a scalable, **cloud-native SIEM and SOAR** solution. It delivers intelligent security analytics and threat intelligence across the enterprise, providing a single solution for attack detection, threat visibility, proactive hunting, and threat response. Because it is cloud-native, there is no infrastructure to maintain, and it scales with data volume. Sentinel stores data in a **Log Analytics workspace** and is also available in the **Microsoft Defender portal**, unified with Defender XDR.

![A diagram shows Microsoft Sentinel's cycle: collect, detect, investigate, respond. On the left, data connectors bring in data from Microsoft 365, Microsoft Entra ID, Defender XDR, Azure activity, AWS and other clouds, firewalls, and on-premises servers using standard formats like Syslog and CEF. Data flows into a Log Analytics workspace. Detect uses analytics rules, machine learning, and threat intelligence to create alerts, which are grouped into incidents. Investigate uses an investigation graph, hunting queries in Kusto Query Language, notebooks, and workbooks for visual dashboards. Respond uses automation rules and playbooks built on Azure Logic Apps to, for example, disable a user, isolate a device, and post to Teams.](/graphics/sc/microsoft-sentinel.svg)

Sentinel works in four stages:

## Collect

Sentinel collects data at cloud scale across all users, devices, applications, and infrastructure, on premises and in multiple clouds. **Data connectors** ingest data:

- **Microsoft sources** with built-in, often one-click connectors: Microsoft Defender XDR, Microsoft 365, Microsoft Entra ID, Azure Activity, Defender for Cloud.
- **Third-party and other clouds**: AWS, Google Cloud, firewalls, and many security products.
- **Standard formats**: **Syslog** and **Common Event Format (CEF)** for appliances, plus REST APIs and custom logs.

Connectors are packaged with related content, such as analytics rules and workbooks, in **solutions** from the **Content hub**.

## Detect

Sentinel uses analytics to detect threats and minimize false positives:

- **Analytics rules** search data for suspicious patterns and create **alerts**. Types include **scheduled** query rules written in **Kusto Query Language (KQL)**, **near-real-time** rules, **Microsoft security** rules that create incidents from other Microsoft products' alerts, **anomaly** rules, and **Fusion**, which uses machine learning to correlate low-fidelity signals into high-fidelity multistage attack incidents.
- **Threat intelligence** feeds, including Microsoft's, add known malicious indicators such as IP addresses and domains to match against your data.
- **UEBA** (user and entity behavior analytics) builds baselines of normal behavior for users and devices and flags anomalies.

Related alerts are grouped into **incidents**, which are the unit analysts work on, with severity, status, owner, and evidence.

## Investigate

Analysts investigate incidents with:

- The **investigation graph**, which visually shows the entities involved (users, hosts, IPs) and how they connect, helping find the scope and root cause.
- **Hunting**: proactively searching for threats that haven't triggered alerts, using built-in and custom **KQL hunting queries** based on frameworks like **MITRE ATT&CK**. **Livestream** sessions run queries continuously, and **bookmarks** save interesting results.
- **Notebooks** (Jupyter) for advanced analysis and machine learning.
- **Workbooks**: interactive dashboards that visualize data, such as sign-in trends or firewall activity.

## Respond

Sentinel's SOAR capabilities automate response:

- **Automation rules** centrally manage incident handling, such as assigning owners, changing severity, adding tags, or triggering playbooks when incidents are created or updated.
- **Playbooks** are collections of procedures built on **Azure Logic Apps** that run in response to alerts or incidents. A playbook can enrich an incident with threat intelligence, disable a compromised account in Entra ID, isolate a device through Defender for Endpoint, block an IP on a firewall, or post a message in Microsoft Teams. Hundreds of connectors make integration easy.

## Costs

Sentinel is billed mainly on the volume of data **ingested and analyzed**, with options such as pay-as-you-go and **commitment tiers** for predictable volumes. Some Microsoft data sources, such as Azure Activity logs and Microsoft Defender alerts, can be ingested at no extra charge.

## Real-world scenario

A library consortium connects Entra ID, Microsoft 365, Defender XDR, and its branch firewalls (via CEF) to Sentinel. A scheduled analytics rule flags many failed sign-ins followed by a success from an unfamiliar country. Fusion correlates it with a mailbox forwarding rule created minutes later and raises a high-severity incident. An automation rule assigns it to the on-call analyst and triggers a playbook that disables the account, revokes sessions, and posts to the SOC Teams channel. The analyst uses the investigation graph to confirm which mailboxes were accessed.

## Common misconceptions

- *"A SIEM automatically fixes threats."* SIEMs detect and correlate; SOAR automates responses.
- *"Sentinel requires servers to install."* It is a cloud-native SaaS service.
- *"Sentinel only reads Microsoft data."* It connects to third-party and multi-cloud sources.

## Key takeaways

- SIEM collects and analyzes security data to detect threats; SOAR automates response workflows.
- Microsoft Sentinel is a cloud-native SIEM and SOAR built on Log Analytics.
- Data connectors ingest Microsoft, third-party, multi-cloud, Syslog, and CEF data.
- Analytics rules, Fusion, UEBA, and threat intelligence create alerts that group into incidents.
- Investigation graph, hunting, notebooks, and workbooks support analysis; automation rules and Logic Apps playbooks automate response.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Microsoft Sentinel?](https://learn.microsoft.com/en-us/azure/sentinel/overview), accessed December 9, 2026.
- [Automate threat response with playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automate-responses-with-playbooks), accessed December 9, 2026.
