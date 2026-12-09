## Learning objectives

By the end of this lesson you should be able to:

- Describe the Microsoft Purview portal and the solutions it brings together.
- Describe Compliance Manager and its key elements: controls, assessments, templates, and improvement actions.
- Describe how compliance score is calculated and used.
- Distinguish Microsoft-managed actions from customer-managed actions.

## The Microsoft Purview portal

**Microsoft Purview** is a comprehensive set of solutions that help organizations **govern, protect, and manage** their entire data estate, and meet compliance and risk requirements. The **Microsoft Purview portal** (purview.microsoft.com) is the unified place to access these solutions. Its home page shows solution cards and recommended actions, and it gives role-based access so compliance, privacy, legal, and data teams each see what they need.

Purview solutions include:

- **Data security:** Information Protection, Data Loss Prevention, Insider Risk Management, Data Security Posture Management.
- **Data governance:** Unified Catalog, Data Map, data quality.
- **Risk and compliance:** Compliance Manager, eDiscovery, Audit, Data Lifecycle Management, Records Management, Communication Compliance.

![A diagram shows the Microsoft Purview portal with three solution groups: data security, data governance, and risk and compliance. Compliance Manager is expanded: regulatory templates such as ISO 27001, NIST 800-53, and GDPR create assessments; each assessment contains controls; controls contain improvement actions that are either Microsoft-managed or customer-managed. Points from completed actions add up to a compliance score gauge showing 72 percent. A legend shows action points by type: preventive mandatory actions earn the most, and detective or corrective discretionary actions earn fewer.](/graphics/sc/purview-compliance.svg)

## Compliance Manager

**Microsoft Purview Compliance Manager** is a feature in the Purview portal that helps manage an organization's compliance requirements with greater ease and convenience. It helps throughout the compliance journey, from taking inventory of data protection risks to managing the complexities of implementing controls, staying current with regulations and certifications, and reporting to auditors.

Compliance Manager provides:

- **Prebuilt assessments** for common industry and regional standards and regulations, and custom assessments for unique needs.
- **Workflow capabilities** to complete risk assessments: assign improvement actions to people, track status, and upload evidence.
- **Step-by-step guidance** on improvement actions.
- **A risk-based compliance score** to measure progress.

Its key elements are:

- **Controls:** a requirement of a regulation, standard, or policy. Each control defines how an organization assesses and manages system configuration, process, and responsibility. Controls are either **Microsoft-managed** (Microsoft implements them as the cloud provider), **customer-managed** (you implement them), or **shared**.
- **Assessments:** a grouping of controls from a specific regulation, standard, or policy, such as an ISO 27001 assessment. Completing the actions within an assessment helps meet that standard's requirements.
- **Templates (regulations):** the framework of controls used to create an assessment. Compliance Manager offers hundreds of regulatory templates, such as ISO 27001, NIST 800-53, GDPR, and HIPAA. Organizations can also create custom templates.
- **Improvement actions:** centralized guidance on what to do to satisfy a control, with implementation instructions, the ability to assign the action to a team member, and a place to store **evidence** of completion.

Compliance Manager also continuously monitors some actions automatically using signals from Microsoft 365 configuration, so their status updates without manual entry.

## Compliance score

**Compliance score** measures progress in completing recommended improvement actions within controls. It helps an organization understand its current compliance posture and prioritize actions based on their potential to reduce risk. Your score is calculated from points earned by completing actions; the higher the score, the further you are toward meeting standards.

Actions are weighted by **risk**. Each action has a point value based on:

- Whether it is **mandatory** (cannot be bypassed) or **discretionary** (depends on users following policy).
- Whether it is **preventive** (blocks specific risks), **detective** (monitors and finds irregularities), or **corrective** (reduces impact after an incident).

Preventive, mandatory actions are worth the most points; corrective, discretionary actions the fewest. The score includes **Microsoft-managed actions** that Microsoft has already completed for its services, as well as your **customer-managed actions**.

Benefits of the compliance score:

- Helps an organization **understand its current compliance posture**.
- Helps **prioritize** actions based on their potential to reduce risk.
- Provides a measure that can be **reported** to leadership.

An important caveat: compliance score does not express an absolute measure of compliance with any regulation. It shows the extent to which you've adopted controls that reduce risk, and Microsoft does not guarantee that following it makes you compliant.

## Real-world scenario

A library consortium opens Compliance Manager in the Purview portal and sees an initial compliance score of 61 percent from the default data protection baseline. Because it processes patron data from European visitors, it adds a GDPR assessment using the prebuilt template. Compliance Manager shows that Microsoft-managed controls, such as physical datacenter security, are already complete. The highest-value customer actions are enabling MFA for all users and applying sensitivity labels to patron data. The IT lead assigns these to staff, who upload evidence when done. The score rises to 72 percent, and the report goes to the board.

## Common misconceptions

- *"A 100 percent compliance score means we are legally compliant."* It measures adopted controls, not legal certification.
- *"Customers must complete Microsoft-managed actions."* Microsoft completes them for its services.
- *"All improvement actions are worth the same."* Points depend on mandatory or discretionary and preventive, detective, or corrective type.

## Key takeaways

- The Purview portal unifies data security, data governance, and risk and compliance solutions.
- Compliance Manager uses templates to create assessments made of controls with improvement actions.
- Controls can be Microsoft-managed, customer-managed, or shared.
- Compliance score weights actions by risk: preventive and mandatory actions earn the most points.
- Compliance score helps understand posture and prioritize work, but does not certify compliance.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Purview Compliance Manager](https://learn.microsoft.com/en-us/purview/compliance-manager), accessed December 9, 2026.
- [Compliance score calculation](https://learn.microsoft.com/en-us/purview/compliance-score-calculation), accessed December 9, 2026.
