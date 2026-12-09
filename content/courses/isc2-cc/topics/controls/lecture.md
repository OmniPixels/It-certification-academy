## Learning objectives

By the end of this lesson you should be able to:

- Classify a control as technical, administrative, or physical by how it operates.
- Classify a control as preventive, detective, corrective, deterrent, recovery, directive, or compensating by its function.
- Combine control types into layered defense.
- Explain when a compensating control is appropriate and how to evaluate it.

## What a control is

A **security control** is a safeguard or countermeasure that protects the confidentiality, integrity, or availability of information and systems. Controls are how risk responses become real: when an organization decides to mitigate a risk, it selects and operates controls. The CC exam expects you to classify controls in two independent ways: **how** they operate and **what** they are meant to achieve.

## Classify by mechanism

The library's checkout workstation needs protection because it accesses patron accounts.

- A role check in software is a **technical** (logical) control. Technical controls are implemented in hardware, software, or firmware: access control lists, encryption, MFA, firewalls, antivirus, and audit logging.
- A requirement that supervisors review role assignments each quarter is an **administrative** (managerial) control. Administrative controls are policies, procedures, training, background checks, and job rotation.
- A locked staff room is a **physical** control. Physical controls include fences, locks, guards, badge readers, CCTV, lighting, and environmental protections such as fire suppression.

Categorize a control by how it operates. A badge reader uses electronics but controls physical entry, so it is physical. The rule specifying who receives a badge is administrative.

![A grid diagram. Columns show three mechanisms: technical, administrative, and physical. Rows show three functions: preventive, detective, and corrective. Each cell contains an example. Technical preventive is multifactor authentication; technical detective is an intrusion detection alert; technical corrective is restoring from backup. Administrative preventive is an acceptable use policy; administrative detective is a quarterly access review; administrative corrective is an incident response procedure. Physical preventive is a locked door; physical detective is CCTV; physical corrective is a fire suppression system.](/graphics/cc/controls.svg)

## Describe the intended effect

You can also categorize controls by function:

- A **preventive** control attempts to stop an unwanted event: locks, MFA, firewall rules, separation of duties.
- A **detective** control identifies that it happened or is happening: logs, alarms, CCTV review, intrusion detection, audits.
- A **corrective** control helps restore an acceptable state or fixes the problem: patching after an incident, restoring a file, quarantining malware.
- A **deterrent** control discourages an attacker: warning banners, visible cameras, guards.
- A **recovery** control restores operations after a disruption: backups, disaster recovery sites.
- A **directive** control tells people what to do: policies, signs, procedures.
- A **compensating** control provides an alternative when the preferred control is not possible.

A door latch can prevent entry, a door-open alert can detect that the door was held open, and a recovery procedure can restore normal protection when the latch breaks. Technical, administrative, and physical describe the mechanism. Preventive, detective, and corrective describe its role. One control can serve more than one function: a visible camera both deters and detects.

## Layer the safeguards

No single control is enough. **Defense in depth** combines controls of different types so that a failure in one is caught by another. Preventive controls reduce how often incidents start; detective controls reveal the ones that get through; corrective and recovery controls limit the damage.

Suppose the library adds an AI tool that suggests article categories from staff submissions. The administrative control defines which information staff may submit. The system can use a technical control to restrict access to the tool and audit submissions. The organization may need physical controls around the computers and storage where source records are kept. Design each layer around a plausible failure, such as a mistaken upload or an unauthorized person using an unlocked machine.

## Compensating controls

A **compensating control** addresses a risk when the preferred control is impractical. A supported application should use the approved access method. If an older service temporarily cannot, an organization might restrict it to managed terminals, monitor access, and set an exception end date. Evaluate whether those measures actually reduce the stated risk, and record who has approved them. A compensating control should provide a similar level of protection, not just any control.

## Selecting controls sensibly

Choose controls based on the risk assessment, not on fashion. Consider cost, usability, and whether staff will actually follow them. A control people routinely bypass, such as a door propped open because the badge reader is slow, offers little protection. Catalogs such as NIST SP 800-53 list control families that organizations can tailor to their needs.

## Real-world scenario

After a laptop theft from the staff room, the library reviews its controls. Preventive: the room has a lock but the door is often propped open (physical control not operating). Detective: no camera covers the room. Corrective: the laptop was encrypted (technical control), so the data stayed protected. The response adds a self-closing door with an alarm when held open (physical preventive and detective), a reminder in staff training (administrative directive), and confirms that every laptop's encryption is reported in device management (technical detective).

## Common misconceptions

- *"A badge reader is a technical control because it is electronic."* It controls physical entry, so it is a physical control.
- *"Policies don't count as controls."* Administrative controls are a core control type.
- *"Any substitute counts as a compensating control."* It must address the same risk to a similar degree and be approved.

## Key takeaways

- By mechanism: technical (logical), administrative (managerial), and physical.
- By function: preventive, detective, corrective, plus deterrent, recovery, directive, and compensating.
- Classify by how a control operates, and separately by what it is meant to achieve.
- Layer different types for defense in depth so one failure is caught by another.
- Compensating controls need approval, a time limit, and evidence that they actually reduce the risk.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-53 Rev. 5, Security and Privacy Controls](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), accessed December 9, 2026.
- [NIST glossary: security control](https://csrc.nist.gov/glossary/term/security_control), accessed December 9, 2026.
