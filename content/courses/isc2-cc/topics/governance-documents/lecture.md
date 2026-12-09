## Learning objectives

By the end of this lesson you should be able to:

- Distinguish laws and regulations, contracts, frameworks, policies, standards, procedures, and guidelines.
- Explain which documents are mandatory and which are advisory.
- Trace an obligation from its source to a procedure a technician follows.
- Explain what different governance evidence does and does not prove.

## Why governance documents matter

Governance is how an organization directs and controls its security work: who decides, what is required, and how compliance is shown. Without clear documents, every technician makes their own rules, auditors cannot verify anything, and decisions change with whoever is on shift. Governance documents turn outside obligations and management intent into consistent daily practice.

## Start with the source of authority

When the library decides how long to retain records, the answer can come from several places. A **law** or **regulation** is binding when it applies to the organization and activity, such as privacy laws governing personal data or rules for public records. Regulations are rules issued by government agencies under the authority of a law. A **contract** can impose obligations between parties, such as a payment card agreement requiring PCI DSS compliance. An internal **policy** expresses management's direction. Resolve conflicts with the relevant compliance or legal owners, especially where data is held across jurisdictions.

![A pyramid diagram of governance documents. At the base, external obligations: laws, regulations and contracts. Above them, frameworks such as NIST CSF and ISO 27001 that organize outcomes. Then policy, stating management intent and mandatory. Then standards, specific mandatory requirements. Then procedures, mandatory step-by-step instructions. At the top, guidelines, recommended but optional. A side arrow shows that lower levels change more often as tools change.](/graphics/cc/governance-documents.svg)

## Translate obligations into actions

A **framework** organizes outcomes and activities so an organization can assess its program and plan improvements. The NIST Cybersecurity Framework, with its Govern, Identify, Protect, Detect, Respond, and Recover functions, is an example. Frameworks are usually voluntary unless a law or contract requires them.

Internal documents then turn intent into action:

| Document | Purpose | Mandatory? | Example |
| --- | --- | --- | --- |
| **Policy** | High-level management direction and intent | Yes | "Patron data on portable devices must be protected." |
| **Standard** | Specific, measurable requirements that support a policy | Yes | "Laptops must use approved full-disk encryption and a supported OS." |
| **Procedure** | Step-by-step instructions to meet a standard | Yes | "How to enroll a laptop and verify encryption." |
| **Guideline** | Recommendations and good practice | No | "Use a consistent device naming convention." |
| **Baseline** | A specific minimum configuration for a system type | Yes | "Windows 11 baseline derived from CIS Benchmark." |

**Standards** can also come from outside bodies. ISO/IEC 27001 specifies requirements for an information security management system, and CIS Benchmarks offer configuration guidance that an organization can use when developing its own baseline.

Suppose the library's policy requires protection of patron data on portable devices. Its internal standard could require organization-approved full-disk encryption and a supported operating system. Its procedure tells technicians how to enroll a device, check encryption state, and document an exception. A setup guideline could recommend a consistent naming convention for easier inventory searches. The procedure can change when the tools change while the policy retains the same purpose.

## Managing the documents

Good governance documents have an **owner**, an **approval** record, a **version** and effective date, and a scheduled **review**. Policies are approved by senior management and change rarely. Standards and procedures change more often as technology changes. Staff should acknowledge key policies, such as the **acceptable use policy (AUP)**, which states how employees may use organizational systems. When someone cannot meet a requirement, a documented **exception** process records the reason, compensating controls, approver, and expiry date.

## Explain what the evidence proves

The policy gives an auditor evidence of management's direction. A configuration report can show which devices meet the standard at a point in time. A ticket records that someone followed the exception procedure. None of these proves every device behaves as expected under every condition. Sample devices, reconcile exceptions, and check whether recent changes altered scope.

For AI services, apply the same hierarchy: a policy states that AI tools must protect patron data, a standard lists approved tools and permitted datasets, a procedure describes how staff review outputs before publishing, and exception ownership is assigned.

## Real-world scenario

A branch manager asks a technician to set up a new tablet "the quick way" without encryption because the procedure takes ten minutes. The technician explains that the standard makes encryption mandatory, and that skipping it would need an approved exception from the policy owner. The manager agrees to wait. Later, the technician suggests a shorter enrollment method to the procedure owner, who updates the procedure. The policy and standard stay the same, but the procedure improves.

## Common misconceptions

- *"Guidelines must always be followed."* Guidelines are recommendations; standards and procedures are mandatory.
- *"A framework is a law."* Frameworks are voluntary unless a law, regulation, or contract requires them.
- *"Once written, policies are finished."* Documents need owners, reviews, and updates.

## Key takeaways

- Laws and regulations bind; contracts bind the parties; frameworks organize good practice.
- Policies state intent; standards set specific requirements; procedures give steps; guidelines advise.
- Policies, standards, procedures, and baselines are mandatory; guidelines are not.
- Documents need owners, approval, versions, reviews, and an exception process.
- Evidence such as reports and tickets shows compliance at a point in time, not under every condition.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), accessed December 9, 2026.
- [ISO/IEC 27001 information security management systems](https://www.iso.org/standard/27001), accessed December 9, 2026.
