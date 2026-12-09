## Learning objectives

By the end of this lesson you should be able to:

- Explain why patching is one of the most effective security controls.
- Describe a patch management process from discovery to verification.
- Prioritize updates using severity, exploitation, and exposure.
- Handle firmware, third-party software, end-of-life systems, and failed updates.

## Why patching matters

Most successful attacks do not use secret, never-before-seen flaws. They use **known vulnerabilities** for which a fix already exists, against systems that have not been updated. When a vendor releases a security update, attackers study it to learn what it fixes and build exploits, sometimes within days. Every day between the release and the install is a window of exposure. A disciplined patch process shrinks that window.

## The patch management process

![A circular process diagram with six steps: inventory systems and software, monitor for new updates and advisories, assess and prioritize by severity and exploitation, test on a pilot group, deploy in rings with a maintenance window, and verify and report compliance. An emergency path skips straight from assess to deploy for actively exploited vulnerabilities, with testing reduced but not skipped.](/graphics/ccst/endpoint-updates.svg)

1. **Inventory.** Know every system, operating system, and application version (from the previous lesson).
2. **Monitor.** Track vendor advisories, such as Microsoft's monthly security updates ("Patch Tuesday," the second Tuesday of each month), Cisco security advisories, and browser release notes. Government sources such as CISA's **Known Exploited Vulnerabilities (KEV)** catalog list flaws attackers are actively using.
3. **Assess and prioritize.** Decide what to patch first (see below).
4. **Test.** Install updates on a representative pilot group to catch compatibility problems before they reach everyone.
5. **Deploy.** Roll out in stages, or **rings**: IT staff first, then a wider pilot, then everyone. Schedule servers during a **maintenance window** approved through change management.
6. **Verify and report.** Confirm installation succeeded, reboot where required, and track compliance. Investigate devices that repeatedly fail to update.

## Prioritizing updates

Not every update is equally urgent. Consider:

- **Severity:** Vendors rate updates (for example, Critical, Important, Moderate). The **CVSS** score, from 0 to 10, describes the technical severity of a vulnerability.
- **Active exploitation:** A flaw listed in CISA KEV, or reported as exploited "in the wild," should jump the queue, even if its CVSS score is not the highest.
- **Exposure:** Internet-facing systems such as VPN gateways, firewalls, web servers, and email servers are reached first by attackers.
- **Asset value:** Systems holding sensitive data or supporting critical services deserve faster attention.

A **zero-day** is a vulnerability that attackers exploit before a patch is available. While waiting for a fix, apply vendor **workarounds** or **mitigations**, such as disabling an affected feature, blocking a port, or adding detection rules, and patch as soon as the update ships.

## Types of updates

- **Security patches** fix specific vulnerabilities.
- **Cumulative updates** bundle all previous fixes, which simplifies catching up.
- **Feature updates** add capabilities and can change behavior, so they deserve more testing.
- **Hotfixes** address a specific urgent problem, sometimes outside the normal schedule.
- **Firmware updates** fix the low-level software in BIOS/UEFI, network devices, storage controllers, printers, and IoT devices.

## Do not forget firmware and third-party software

Operating system updates are often automated, but other components are easy to miss:

- **Third-party applications** such as browsers, PDF readers, Java, Zoom, and compression tools are frequent targets. Use the management platform or a third-party patching tool to keep them current.
- **Network devices.** Routers, switches, firewalls, and wireless APs run their own operating systems, such as Cisco IOS XE. Their vulnerabilities are especially dangerous because these devices see all traffic.
- **BIOS/UEFI and device firmware.** Updates fix security flaws in the boot process and hardware. Apply them carefully: a power loss during a firmware update can leave a device unusable, so use a UPS or AC power and follow the vendor's procedure.
- **IoT devices** such as cameras and smart displays often ship with old firmware and are rarely updated.

Only install updates from official vendor sources, and verify signatures or hashes where the vendor provides them. Fake "update" pop-ups are a classic way to deliver malware.

## End-of-life systems

When a product reaches **end of life (EOL)** or **end of support**, the vendor stops releasing security updates. Every new vulnerability stays open permanently. The best answer is to upgrade or replace the system. If that is impossible in the short term, for example a medical device or industrial controller that only runs on an old OS, apply **compensating controls**: isolate it on its own network segment, restrict which systems can reach it, remove internet access, and monitor it closely. Document the accepted risk.

## When updates fail

Updates sometimes break things. A good process includes a **rollback plan**: uninstalling the update, restoring a snapshot, or reverting firmware. Record the failure, report it to the vendor, and use a workaround until a fixed update is available. Do not quietly leave the system unpatched forever.

## Scenario: the VPN gateway advisory

On a Wednesday, the vendor of the company's VPN gateway publishes a critical advisory, and CISA adds the flaw to the KEV catalog the next day. The gateway is internet-facing and used by every remote worker. This is the top priority. The team applies the vendor's interim mitigation the same day, schedules an emergency change for that evening, installs the fixed firmware with a rollback image ready, verifies remote access works, and checks the gateway logs for signs that the flaw was exploited before the patch.

## Common misconceptions

- *"Only the operating system needs updating."* Browsers, plug-ins, firmware, and network devices are frequent attack paths.
- *"The highest CVSS score is always patched first."* Active exploitation and exposure can make a lower-scored flaw more urgent.
- *"Testing means waiting weeks."* For actively exploited flaws, test quickly on a small group and deploy within days.

## Key takeaways

- Most attacks exploit known, already-patched vulnerabilities; patching closes the window.
- Follow a cycle: inventory, monitor, prioritize, test, deploy in rings, verify.
- Prioritize by active exploitation (CISA KEV), exposure, asset value, and severity (CVSS).
- Include third-party apps, network devices, BIOS/UEFI, and IoT firmware.
- Replace end-of-life systems or isolate them with compensating controls; keep a rollback plan.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning](https://csrc.nist.gov/pubs/sp/800/40/r4/final), accessed December 9, 2026.
- [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), accessed December 9, 2026.
