## Learning objectives

Explain the principles behind security goals, risk, and ethics, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A library's checkout tablets store borrower records and must remain usable throughout opening hours.

## Core concepts

Confidentiality restricts disclosure, integrity preserves trustworthy records, and availability keeps services usable. A vulnerability is a weakness, a threat is a potential cause of harm, and risk combines the likelihood and consequences of harm. An exploit takes advantage of a weakness, and an attack vector is the path through which harm can occur. Hardening removes unnecessary exposure. Defense in depth combines independent controls so a single failure does not determine the outcome.

## Work through the scenario

A lost tablet exposes an unlocked session. Shorter idle timeouts limit access, device encryption protects powered-off storage, and a tested spare tablet helps restore service. The support technician works within authorization, reports the incident privately, and avoids copying patron data into public tickets. Opportunistic criminals, insiders, and state-linked actors can have different motives, so prioritize evidence and impact over guesses about identity.

## Compare the controls

| Observation | Control to check first | Security property |
| --- | --- | --- |
| Someone can view a patron record on an unattended tablet | Session timeout and account access | Confidentiality |
| Checkout dates change unexpectedly | Write permissions and audit evidence | Integrity |
| A broken tablet prevents the next checkout | Tested spare or alternate checkout process | Availability |

One control can support several properties. A spare tablet helps maintain service, but it still needs the same account and data safeguards as the original.

## Exam focus and key takeaways

A spare restores service. Encryption and export permissions primarily protect information from unauthorized disclosure.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
