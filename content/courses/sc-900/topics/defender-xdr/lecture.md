## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Defender XDR and the Microsoft Defender portal.
- Describe Defender for Office 365, Defender for Endpoint, Defender for Cloud Apps, and Defender for Identity.
- Describe Microsoft Defender Vulnerability Management.
- Describe Microsoft Defender Threat Intelligence.

## Extended detection and response

**Microsoft Defender XDR** is an **extended detection and response (XDR)** suite that natively coordinates detection, prevention, investigation, and response across **endpoints, identities, email, applications**, and more. Instead of each product working alone, Defender XDR combines their signals. It correlates alerts into **incidents** that show the full story of an attack, performs **automatic investigation and response**, and can trigger **automatic attack disruption** to contain in-progress attacks such as ransomware by disabling compromised accounts and isolating devices.

![A diagram shows Microsoft Defender XDR combining four main workloads around a correlation engine. Defender for Office 365 protects email and collaboration from phishing and malicious attachments. Defender for Endpoint protects devices with next-generation antivirus, EDR, and attack surface reduction. Defender for Identity monitors on-premises Active Directory signals for identity attacks. Defender for Cloud Apps acts as a CASB for SaaS apps and shadow IT. Defender Vulnerability Management and Microsoft Defender Threat Intelligence feed in. Signals flow into unified incidents in the Microsoft Defender portal, with automatic attack disruption, advanced hunting, and Microsoft Sentinel integration.](/graphics/sc/defender-xdr.svg)

## Microsoft Defender for Office 365

**Defender for Office 365** protects against threats from email messages, links (URLs), and collaboration tools such as Teams, SharePoint, and OneDrive. It is offered in two plans:

- **Plan 1:** **Safe Attachments** (opens attachments in a sandbox before delivery), **Safe Links** (checks URLs at click time), anti-phishing with impersonation protection, and real-time detections.
- **Plan 2:** everything in Plan 1, plus **Threat Explorer**, **automated investigation and response (AIR)**, **attack simulation training** to run realistic phishing simulations, and threat trackers.

Exchange Online Protection (EOP) provides baseline anti-spam and anti-malware for all Microsoft 365 mailboxes.

## Microsoft Defender for Endpoint

**Defender for Endpoint** is a platform designed to help enterprises prevent, detect, investigate, and respond to advanced threats on devices: Windows, macOS, Linux, Android, iOS, and servers. Capabilities include:

- **Threat and vulnerability management** (now part of Defender Vulnerability Management).
- **Attack surface reduction** rules that block risky behaviors, such as Office apps creating executable files.
- **Next-generation protection** (Microsoft Defender Antivirus) using machine learning and cloud protection.
- **Endpoint detection and response (EDR)** to detect advanced attacks and give analysts a device timeline.
- **Automated investigation and remediation** to examine alerts and fix issues.
- **Microsoft Security Experts** managed services for hunting.

## Microsoft Defender for Cloud Apps

**Defender for Cloud Apps** is a **cloud access security broker (CASB)**: it sits between users and cloud services to give visibility and control over SaaS apps. Its framework covers:

- **Discover and control shadow IT:** identify the cloud apps in use (often hundreds that IT doesn't know about) by analyzing traffic logs, with a risk score for each app.
- **Protect sensitive information** anywhere in the cloud, with policies and integration with Microsoft Purview.
- **Protect against cyberthreats and anomalies,** such as impossible travel, mass downloads, or ransomware activity in apps.
- **Assess compliance** of cloud apps against regulatory standards.

It also includes **SaaS security posture management** and **app governance** for OAuth apps. With **Conditional Access App Control**, it can monitor and control sessions in real time, for example blocking downloads of sensitive files to unmanaged devices.

## Microsoft Defender for Identity

**Defender for Identity** is a cloud-based solution that uses signals from **on-premises Active Directory** (and AD FS and AD CS) to identify, detect, and investigate advanced threats, compromised identities, and malicious insider actions. Sensors installed on domain controllers analyze traffic and events. It helps:

- **Proactively assess** identity security posture, such as weak configurations.
- **Detect** reconnaissance, compromised credentials (for example pass-the-hash, pass-the-ticket, brute force), **lateral movement**, and **domain dominance** activities.
- **Investigate** alerts and user activities with a clear timeline.

## Microsoft Defender Vulnerability Management

**Defender Vulnerability Management** provides asset visibility, intelligent assessments, and built-in remediation tools across Windows, macOS, Linux, Android, iOS, and network devices. It continuously discovers devices and software, assesses vulnerabilities and misconfigurations, and **prioritizes** them by threat landscape, detections, and business context. It supports **remediation** through security recommendations, requests to IT, and the ability to block vulnerable applications.

## Microsoft Defender Threat Intelligence

**Microsoft Defender Threat Intelligence (Defender TI)** helps analysts understand and respond to threats by aggregating and enriching critical data. It provides **intel profiles** of threat actors and their tools, **articles** from Microsoft researchers, and **indicators** such as IP addresses, domains, and file hashes. Analysts can pivot across internet infrastructure data such as passive DNS, WHOIS, and certificates to uncover related attacker infrastructure. Threat intelligence also powers detections across Defender XDR and Sentinel.

## The Microsoft Defender portal

The **Microsoft Defender portal** (security.microsoft.com) is the single place to monitor and manage security across identities, data, devices, apps, and infrastructure. It provides:

- A unified **incidents and alerts** queue across Defender products, with Sentinel integrated in the unified security operations platform.
- **Advanced hunting** with KQL across up to 30 days of raw data.
- **Threat analytics** reports on current threats.
- **Secure Score** for Microsoft 365 posture, with improvement actions.
- **Learning hub** and role-based access for different teams.

## Real-world scenario

A library staff member receives a phishing email with a malicious link. **Safe Links** blocks the click, but a second user had already opened an attachment on an unmanaged laptop. **Defender for Endpoint** on a library PC detects suspicious PowerShell activity; **Defender for Identity** flags a pass-the-hash attempt against a domain controller. Defender XDR correlates these into one incident, and **automatic attack disruption** disables the compromised account. Analysts use advanced hunting in the Defender portal to find other affected devices.

## Common misconceptions

- *"Defender for Identity protects only cloud identities."* It uses on-premises AD signals.
- *"Defender for Cloud Apps is antivirus."* It is a CASB for cloud apps.
- *"Each Defender product must be investigated separately."* Defender XDR correlates them into unified incidents.

## Key takeaways

- Defender XDR correlates signals across email, endpoints, identities, and apps into incidents with automatic response.
- Defender for Office 365 protects email and collaboration with Safe Attachments, Safe Links, and attack simulation.
- Defender for Endpoint protects devices with antivirus, ASR rules, EDR, and automated remediation.
- Defender for Cloud Apps is a CASB for shadow IT discovery and app control; Defender for Identity protects on-premises AD.
- Vulnerability Management prioritizes weaknesses; Defender TI enriches threat context; the Defender portal unifies it all.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Microsoft Defender XDR?](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender), accessed December 9, 2026.
- [Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint), accessed December 9, 2026.
