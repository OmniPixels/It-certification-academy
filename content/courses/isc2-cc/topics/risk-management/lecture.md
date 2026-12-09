## Learning objectives

By the end of this lesson you should be able to:

- Define asset, threat, vulnerability, likelihood, impact, and risk, and explain how they relate.
- Describe the risk management lifecycle from identification to monitoring.
- Distinguish inherent risk, residual risk, risk appetite, and risk tolerance.
- Choose among avoiding, mitigating, transferring, and accepting a risk, and record the decision.

## Identify the decision

A library plans to lend tablets containing saved accessibility preferences. The useful question is what can happen to the service or information, how likely it is under current conditions, and how severe the consequences would be. The tablets and the preferences are **assets**. An unattended device creates an opportunity for unauthorized access, which is a **threat**. A missing automatic lock is a **vulnerability**. Exposure of another patron's preferences is a possible **consequence**, or impact.

**Risk** combines these ideas: the possibility that a threat exploits a vulnerability and harms an asset, weighed by **likelihood** (how probable it is) and **impact** (how bad it would be). Risk management is the ongoing process of finding these possibilities, deciding which matter most, and treating them so the organization can pursue its goals with an acceptable level of exposure. Security exists to support the mission, not to eliminate every risk at any cost.

![A cycle diagram of the risk management lifecycle with five stages: frame the scope and context, identify assets, threats and vulnerabilities, assess likelihood and impact, respond by avoiding, mitigating, transferring or accepting, and monitor and review. A small risk register card in the center lists scenario, owner, response, residual risk and review date.](/graphics/cc/risk-management.svg)

## Follow the lifecycle

Start by **framing** the assessment: define the scope, the people affected, and the criteria you will use. Then **identify** assets and dependencies, plausible threat scenarios, and vulnerabilities. **Assess** each scenario by estimating likelihood and impact, and **rank** scenarios using consistent criteria. A qualitative scale such as low, medium, and high can work if each category has a clear meaning. For example, a lost device with an active patron session may have a greater confidentiality impact than an offline device that is factory reset between loans.

Assessments can be **qualitative**, using ratings and a heat map, or **quantitative**, using numbers such as single loss expectancy (asset value × exposure factor) and annualized loss expectancy (single loss expectancy × annual rate of occurrence). Most organizations use qualitative ratings for speed and add numbers where they support an investment decision.

## Choose a response

There are four standard responses:

- **Avoid** the risk by discontinuing the activity, for example no longer storing sensitive preferences on loaned tablets.
- **Mitigate** (reduce) it with controls, for example enforcing a screen lock and removing profiles when a tablet is returned.
- **Transfer** (share) part of the financial impact through a contract or insurance. Outsourcing a service does not automatically transfer all legal or reputational consequences; the library is still accountable to its patrons.
- **Accept** the remaining exposure through an informed decision by the appropriate owner.

Ignoring a risk is not a response. Acceptance must be deliberate, documented, and made by someone with the authority to accept that level of risk.

## Appetite, tolerance, and priorities

**Risk appetite** is the broad amount and type of risk an organization is willing to pursue to meet its objectives. A public library may have a low appetite for risks to patron privacy but a higher appetite for trying new outreach technology. **Risk tolerance** expresses the acceptable variation around specific objectives, such as "no more than one hour of catalog downtime during opening hours." These statements help staff make consistent decisions without escalating every choice.

**Risk priorities** come from the ranking: high-likelihood, high-impact risks are treated first, while low-ranked risks may be accepted or scheduled for later. Priorities should also consider legal obligations and dependencies, since a low-scored weakness on a system that many others rely on may deserve earlier attention.

## Document and revisit

Record the scenario, impact, current controls, response, owner, review date, and residual risk in the **risk register**. **Inherent risk** describes exposure before the controls being evaluated. **Residual risk** is what remains once those controls operate. Check whether the lock policy really applies to every enrolled tablet: a control that exists on paper but not in practice leaves the inherent risk in place.

Risk changes. A new lending partner, a software update, or a pattern of missing devices can change your assessment, so the lifecycle ends with **monitoring** and repeats. Key risk indicators, such as the number of tablets returned without a reset, provide early warning.

For an AI-assisted service, assess the data, the model, and the surrounding workflow. A change to training data can affect model integrity. Record who approves dataset updates and what evidence shows the resulting service still meets its objectives.

## Real-world scenario

The library's IT coordinator lists three scenarios for the tablet program: a lost tablet exposing preferences (likelihood medium, impact medium), malware installed by a patron (likelihood low because tablets are managed, impact medium), and a vendor outage preventing loans (likelihood low, impact low). The coordinator proposes mitigating the first with automatic lock and wipe-on-return, accepting the third, and confirming the device management controls for the second. The branch manager, as risk owner, approves the plan and signs the acceptance in the register with a six-month review date.

## Common misconceptions

- *"Risk management means eliminating risk."* It means reducing risk to a level the organization accepts, at a reasonable cost.
- *"Transferring risk transfers responsibility."* Contracts and insurance share costs; accountability remains.
- *"A control listed in the register is working."* Verify that controls operate as intended before claiming lower residual risk.

## Key takeaways

- Risk is the potential for a threat to exploit a vulnerability and harm an asset, weighed by likelihood and impact.
- The lifecycle is frame, identify, assess, respond, and monitor, then repeat.
- Responses are avoid, mitigate, transfer, and accept; acceptance must be informed and authorized.
- Risk appetite and tolerance guide consistent decisions and priorities.
- The risk register records owners, responses, and residual risk, and must be revisited as conditions change.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-30 Rev. 1, Guide for Conducting Risk Assessments](https://csrc.nist.gov/pubs/sp/800/30/r1/final), accessed December 9, 2026.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), accessed December 9, 2026.
