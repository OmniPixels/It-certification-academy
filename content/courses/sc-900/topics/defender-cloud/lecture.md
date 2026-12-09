## Learning objectives

By the end of this lesson you should be able to:

- Describe Microsoft Defender for Cloud as a cloud-native application protection platform.
- Describe cloud security posture management (CSPM) and the secure score.
- Explain how security policies, standards, and recommendations improve posture.
- Describe the enhanced protections of cloud workload protection plans.

## What Defender for Cloud is

**Microsoft Defender for Cloud** is a **cloud-native application protection platform (CNAPP)**. It combines security measures and practices to protect cloud-based applications from cyber threats and vulnerabilities across **Azure**, **on-premises**, and **other clouds** such as AWS and Google Cloud. It brings together three capabilities:

- **DevSecOps:** unifying security management at the code level across multiple DevOps environments.
- **Cloud security posture management (CSPM):** surfacing actions you can take to prevent breaches.
- **Cloud workload protection platform (CWPP):** protecting specific workloads such as servers, containers, storage, databases, and more.

Defender for Cloud is enabled natively in Azure, extends to on-premises and multi-cloud machines through **Azure Arc**, and connects to AWS and Google Cloud accounts through **native connectors** without agents for many features.

![A diagram shows Microsoft Defender for Cloud covering Azure, on-premises through Azure Arc, AWS, and Google Cloud. Three capabilities are shown: DevSecOps for code security, cloud security posture management with a secure score gauge at 68 percent, and cloud workload protection with Defender plans for servers, storage, databases, containers, App Service, and Key Vault. A flow at the bottom shows how posture improves: security standards such as the Microsoft cloud security benchmark are assigned as policies, resources are assessed, recommendations are generated with remediation steps, and fixing them raises the secure score.](/graphics/sc/defender-cloud.svg)

## Cloud security posture management (CSPM)

**Security posture** is how well protected an organization is against threats. **CSPM** continuously assesses resources against standards, identifies weaknesses and misconfigurations, and shows how to fix them. Defender for Cloud provides:

- **Foundational CSPM** (free): continuous assessment, security recommendations, the **secure score**, and the **Microsoft cloud security benchmark**.
- **Defender CSPM** (paid): advanced capabilities such as **attack path analysis**, the **cloud security explorer** for querying risks across environments, agentless scanning for vulnerabilities and secrets, data-aware security posture, and governance rules for assigning owners and due dates to recommendations.

## Secure score

The **secure score** is a measurement of an organization's security posture. A higher score means a lower identified risk level. Defender for Cloud groups recommendations into **security controls**; each control has a maximum number of points, and you gain the points only when **all** recommendations in that control are remediated for all relevant resources. This encourages fixing complete controls that most reduce risk, such as "Enable MFA" or "Remediate vulnerabilities." The score is shown as a percentage and tracked over time.

## Policies, standards, and recommendations

Posture improvement follows a chain:

- A **security standard** is a set of rules that define what "secure" means for a scope. Defender for Cloud uses the **Microsoft cloud security benchmark (MCSB)** by default, and you can add regulatory standards such as ISO 27001, PCI DSS, or NIST SP 800-53, or create custom standards.
- In Azure, standards are implemented as **Azure Policy initiatives**, with each requirement mapped to **policy definitions** that evaluate resources.
- When a resource doesn't meet a requirement, Defender for Cloud produces a **recommendation**: a description of the issue, the affected resources, its risk, and **remediation steps**. Many recommendations offer a **Fix** button or automated remediation.
- The **regulatory compliance dashboard** shows how resources measure against each assigned standard.

By following recommendations, organizations harden resources and raise their secure score.

## Cloud workload protection

Enabling **Defender plans** adds the **CWPP** part of Defender for Cloud: threat detection and protection for specific workload types. Plans include:

- **Defender for Servers:** integrates Defender for Endpoint, vulnerability assessment, just-in-time VM access, file integrity monitoring, and adaptive hardening.
- **Defender for Storage:** detects unusual access, potentially malicious uploads with malware scanning, and data exfiltration.
- **Defender for Databases:** protects Azure SQL, SQL servers on machines, open-source databases, and Cosmos DB from attacks such as SQL injection and brute force.
- **Defender for Containers:** hardens environments, assesses images for vulnerabilities, and detects runtime threats in Kubernetes.
- **Defender for App Service**, **Defender for Key Vault**, **Defender for Resource Manager**, and **Defender for APIs**.

When threats are detected, Defender for Cloud raises **security alerts** with details, affected resources, and remediation steps. Related alerts are correlated into **security incidents**. Alerts can be streamed to Microsoft Sentinel or other SIEMs and appear in the Microsoft Defender portal.

## Real-world scenario

A library enables Defender for Cloud. Foundational CSPM shows a secure score of 54 percent. The top recommendations are to enable MFA on accounts with owner permissions, restrict storage accounts from public access, and apply system updates to VMs. The team fixes all items in the MFA control first, earning its full points. It adds the ISO 27001 standard to track compliance. It then enables Defender for Servers and Defender for Storage; a week later, an alert flags a malware-infected file uploaded to a public submissions container, and the file is quarantined.

## Common misconceptions

- *"Defender for Cloud only protects Azure."* It covers on-premises and multi-cloud resources too.
- *"Fixing one recommendation in a control earns partial points."* You earn a control's points only when all its recommendations are fixed.
- *"CSPM detects active attacks."* CSPM finds weaknesses; workload protection plans detect threats.

## Key takeaways

- Defender for Cloud is a CNAPP combining DevSecOps, CSPM, and CWPP across Azure, hybrid, and multi-cloud.
- CSPM continuously assesses posture; foundational CSPM is free, Defender CSPM adds attack paths and more.
- Secure score measures posture; controls earn points when all their recommendations are fixed.
- Standards like the Microsoft cloud security benchmark are assigned as policies and produce recommendations.
- Defender plans protect servers, storage, databases, containers, and more, raising alerts and incidents.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction), accessed December 9, 2026.
- [Secure score in Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/secure-score-security-controls), accessed December 9, 2026.
