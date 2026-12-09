## Learning objectives

By the end of this lesson you should be able to:

- Explain how governance, risk management, and compliance (GRC) differ and work together.
- Describe roles such as board, executive owner, risk owner, control owner, and compliance lead.
- Use a framework's current and target profiles to plan a security program.
- Identify the records a GRC program maintains: risk register, control inventory, and evidence tracker.

## Three disciplines, one program

**Governance** establishes direction, accountability, and how major decisions are made. **Risk management** identifies and treats uncertainty that matters to objectives. **Compliance** checks whether applicable obligations, such as laws, contracts, and internal policies, are met. They work together. A governance committee may set the tolerance for service interruption. A risk owner decides how to address failing hardware against that tolerance. A compliance lead checks relevant obligations and retains evidence.

When the three are planned separately, organizations get duplicated assessments, conflicting priorities, and evidence collected at the last minute before an audit. A GRC program links them so that one set of decisions, controls, and evidence serves all three purposes.

![A diagram shows three overlapping circles labeled governance, risk, and compliance. Governance sets direction, roles, and policy. Risk identifies, assesses, and treats risks against appetite. Compliance maps obligations, tests controls, and keeps evidence. The overlap in the center is labeled shared records: risk register, control inventory, and evidence tracker. An arrow below shows a framework gap analysis moving from the current profile to the target profile through a prioritized roadmap.](/graphics/cc/grc-planning.svg)

## Give decisions an owner

Clear roles prevent gaps:

| Role | Responsibility |
| --- | --- |
| Board or governing body | Sets risk appetite, approves strategy, holds executives accountable |
| Executive sponsor (for example, CIO or CISO) | Leads the security program, reports to leadership |
| Risk owner | Accountable for a specific risk and for the decision on how to treat it |
| Control owner | Operates and maintains a specific control |
| Compliance lead | Maps obligations to controls, coordinates audits, retains evidence |
| Data owner and custodian | The owner decides classification and access; the custodian handles day-to-day protection |

A **RACI** chart (Responsible, Accountable, Consulted, Informed) is a simple way to show who does what for each activity.

In a small organization one person may hold several roles, such as the IT coordinator who is both control owner and compliance lead. That is workable as long as accountability is written down and someone independent, such as the director, approves risk acceptance. Problems arise when roles exist only in people's heads and disappear when someone leaves.

## Build a program from business needs

Start with the services the organization needs to protect, the people responsible for them, and the requirements that apply. Choose a framework that helps organize outcomes and does not outrun the organization's capacity. Under the NIST Cybersecurity Framework, **Govern** is connected with **Identify, Protect, Detect, Respond, and Recover**. A **current profile** can describe where the organization is today. A **target profile** describes desired outcomes. The gaps inform a prioritized **roadmap** of work, with owners, budgets, and dates.

Planning steps:

1. Understand the mission, services, and stakeholders.
2. Identify applicable obligations (laws, contracts, standards).
3. Assess risks and current controls (current profile).
4. Agree target outcomes with leadership (target profile).
5. Prioritize gaps by risk and obligation, and build the roadmap.
6. Implement, measure, and report progress; repeat the cycle.

## Keep the records connected

A **risk register** tracks decisions and ownership. A **control inventory** names safeguards and links them to risks and obligations. An **evidence tracker** records what needs to be collected, who provides it, and when it expires. A central GRC tool can keep these linked, but a well-maintained small register can be adequate for a small team. The organization needs current ownership and dependable evidence at either scale.

Mapping one control to several obligations saves effort: a single access review process may satisfy a privacy law, a customer contract, and an internal standard. This is often called "test once, comply many."

## Report and improve

A GRC program reports to leadership on a regular cycle. Useful reporting shows the top risks and whether they are within appetite, progress on the roadmap, overdue control tests or expired evidence, open exceptions and when they end, and audit findings with their remediation dates. Leadership uses this to adjust priorities and funding. The program then repeats: obligations change, new services launch, and the current profile moves. Internal audit or an independent reviewer periodically checks that the program itself works, not just individual controls.

## Read a library scenario

Several branches want a shared AI help service. Governance assigns a service owner and sets limits on allowable patron data. Risk management evaluates potential disclosure and inaccurate answers. Compliance checks retention and contract terms. The release decision includes a human fallback, test evidence, and a review date. If a later test shows the service now gives misleading answers, governance gives the owner authority to pause it while risk and compliance responsibilities continue.

## Common misconceptions

- *"Compliance means we are secure."* Meeting obligations is a minimum; risks can exist that no rule addresses.
- *"GRC requires an expensive tool."* Clear ownership and current records matter more than software.
- *"Governance is only for executives."* Technicians operate controls and provide evidence that governance relies on.

## Key takeaways

- Governance sets direction and accountability; risk management treats uncertainty; compliance verifies obligations.
- Assign owners for risks, controls, data, and evidence; a RACI chart clarifies roles.
- Use current and target framework profiles to build a prioritized roadmap.
- Link the risk register, control inventory, and evidence tracker so one control can serve many obligations.
- Compliance is a floor, not proof of security.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), accessed December 9, 2026.
- [NIST SP 800-37 Rev. 2, Risk Management Framework](https://csrc.nist.gov/pubs/sp/800/37/r2/final), accessed December 9, 2026.
