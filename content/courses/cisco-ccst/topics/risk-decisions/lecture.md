## Learning objectives

By the end of this lesson you should be able to:

- Describe the steps of a risk assessment.
- Compare qualitative and quantitative risk analysis, including SLE, ARO, and ALE.
- Use a risk matrix and a risk register.
- Choose between avoiding, mitigating, transferring, and accepting a risk, and explain risk appetite.

## Why risk thinking guides security

No organization can stop every threat. Money, time, and staff are limited, and some controls get in the way of the business. **Risk management** is how organizations decide where to spend effort: on the risks that matter most, reduced to a level leadership can accept. As a technician you will contribute data to these decisions, such as a vulnerability scan, a list of exposed systems, or an estimate of downtime, and you will implement the chosen controls.

## The risk assessment process

1. **Identify assets** and their value to the business, including data, systems, people, and reputation.
2. **Identify threats** that could affect each asset.
3. **Identify vulnerabilities** that the threats could exploit.
4. **Analyze likelihood and impact** for each threat and vulnerability pair.
5. **Evaluate** the resulting risk against the organization's tolerance and rank it.
6. **Choose treatments** and assign owners.
7. **Monitor and review**, because assets, threats, and controls keep changing.

## Qualitative analysis

**Qualitative** analysis uses ratings such as Low, Medium, and High, or scores from 1 to 5, for likelihood and impact. It is fast and works when precise numbers are not available. Plotting each risk on a **risk matrix** (or heat map) shows priorities at a glance.

![A five by five risk matrix with likelihood on the vertical axis and impact on the horizontal axis. Cells shade from green at low likelihood and low impact, through yellow and orange, to red at high likelihood and high impact. Three example risks are plotted: an unpatched internet-facing VPN in the red zone, a lost encrypted laptop in the green zone, and a phishing compromise of email in the orange zone. A legend lists the four treatments: avoid, mitigate, transfer, and accept.](/graphics/ccst/risk-decisions.svg)

The weakness of qualitative analysis is subjectivity: one person's "Medium" is another's "High." Defining each level clearly helps, for example "High impact: more than one day of downtime or exposure of regulated data."

## Quantitative analysis

**Quantitative** analysis puts monetary values on risk:

- **Asset value (AV):** what the asset is worth.
- **Exposure factor (EF):** the percentage of the asset's value lost in one incident.
- **Single loss expectancy (SLE)** = AV × EF, the cost of one incident.
- **Annualized rate of occurrence (ARO):** how many times per year the incident is expected (0.5 means once every two years).
- **Annualized loss expectancy (ALE)** = SLE × ARO, the expected yearly loss.

Example: a customer database is valued at $200,000. A breach would cost about 40% of that value in response, fines, and lost business, so SLE = $80,000. Similar organizations see such a breach roughly once every four years, so ARO = 0.25 and ALE = $20,000 per year. A control costing $8,000 a year that cuts the ARO to 0.05 reduces ALE to $4,000, saving $16,000 a year for an $8,000 cost, which is a sensible investment. A control costing $30,000 a year would cost more than the risk it removes.

Quantitative analysis supports cost-benefit decisions but depends on estimates that may be uncertain. Many organizations use a mix of both approaches.

## Treatment options

| Treatment | Meaning | Example |
| --- | --- | --- |
| **Avoid** | Stop the activity that creates the risk | Decommission an old public FTP server nobody needs |
| **Mitigate** (reduce) | Apply controls to lower likelihood or impact | Add MFA, patch, segment, back up |
| **Transfer** (share) | Shift financial impact to another party | Cyber insurance; contract terms with a managed provider |
| **Accept** | Consciously tolerate the risk | Low-impact risk where controls cost more than the potential loss |

Transferring does not transfer responsibility. If a cloud provider or insurer covers costs, the organization is still accountable to its customers and regulators. **Ignoring** a risk is not acceptance: acceptance is a documented decision by someone with authority.

## Risk appetite, tolerance, and ownership

**Risk appetite** is the overall amount of risk leadership is willing to take in pursuit of its goals; a hospital usually has a low appetite for risks to patient safety. **Risk tolerance** sets acceptable variation for specific measures, such as "no more than four hours of downtime for the booking system." Every significant risk should have a **risk owner**, a manager accountable for the treatment decision, who is usually not the technician implementing the control.

## The risk register

A **risk register** records each identified risk with its description, affected asset, likelihood, impact, score, owner, chosen treatment, planned actions, due dates, and the **residual risk** after controls. It turns risk management into a trackable process and shows auditors and leadership that decisions were made deliberately.

## Scenario: the old booking server

A scan shows the community center's room-booking server runs an unsupported operating system and is reachable from the internet. The technician records the risk: likelihood High (internet-facing, unpatchable), impact Medium (booking data includes names and phone numbers). The options presented to the manager are: avoid (move to a supported cloud booking service), mitigate (place it behind a VPN so only staff can reach it), or accept (not appropriate given the score and personal data). The manager chooses to mitigate now and avoid within six months, records the decision in the register, and sets a review date.

## Common misconceptions

- *"Accepting risk means doing nothing."* Acceptance is a documented, approved decision with a review date.
- *"Insurance removes the risk."* It transfers some financial impact but not responsibility or reputational harm.
- *"Quantitative numbers are precise."* They are estimates; treat them as guides, not facts.

## Key takeaways

- Risk assessment identifies assets, threats, and vulnerabilities, then rates likelihood and impact.
- Qualitative analysis uses ratings and a risk matrix; quantitative uses SLE = AV × EF and ALE = SLE × ARO.
- A control is worthwhile when it reduces ALE by more than it costs.
- Treatments: avoid, mitigate, transfer, or accept. Ignoring is not acceptance.
- Risk appetite and owners guide decisions; the risk register tracks them and the residual risk.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), accessed December 9, 2026.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), accessed December 9, 2026.
