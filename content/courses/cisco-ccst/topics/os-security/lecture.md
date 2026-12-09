## Learning objectives

By the end of this lesson you should be able to:

- Explain what hardening is and why default installations need it.
- Apply common hardening steps to Windows, macOS, and Linux endpoints.
- Configure host firewalls, account controls, and disk encryption.
- Use baselines and benchmarks to keep systems consistently hardened.

## What hardening means

An operating system straight out of the box is built for compatibility and convenience, not security. It may run services you do not need, allow broad user rights, and leave insecure features switched on. **Hardening** reduces the **attack surface**: the total set of ways an attacker could interact with the system. Every unnecessary service, open port, installed application, and privileged account is a potential entry point. Removing or restricting them leaves fewer opportunities for attack.

## The hardening checklist

![A diagram shows a laptop at the center surrounded by six hardening layers: remove unneeded software and services, least-privilege accounts, host firewall, full-disk encryption, endpoint protection, and secure configuration baseline with automatic updates. Arrows point inward to show the attack surface shrinking.](/graphics/ccst/os-security.svg)

**1. Remove what you do not need.** Uninstall unused applications and browser extensions. Disable services that are not required, such as file sharing on a laptop that never shares files, or Remote Desktop on a machine that is never managed remotely. Fewer components means fewer vulnerabilities to patch.

**2. Use least-privilege accounts.** Day-to-day work should happen in a **standard user** account. Administrative rights should come from a separate account or be granted temporarily. On Windows, **User Account Control (UAC)** prompts before changes that require administrator rights; keep it enabled. On Linux and macOS, use `sudo` for individual privileged commands rather than signing in as root. Disable or rename default accounts, remove the built-in guest account, and set strong password and lockout policies.

**3. Turn on the host firewall.** Windows Defender Firewall, the macOS application firewall, and Linux tools such as `ufw`, `firewalld`, or `nftables` filter traffic on the device itself. Host firewalls protect a laptop on hotel Wi-Fi where the corporate firewall cannot help, and they limit lateral movement inside the network. Default to blocking inbound connections and allow only what the device's role requires.

**4. Encrypt the disk.** **BitLocker** (Windows), **FileVault** (macOS), and **LUKS** (Linux) encrypt the entire drive so a lost or stolen device does not expose its data. Store recovery keys centrally, for example in the directory or device management system, never on the device itself. A **TPM** (Trusted Platform Module) chip stores keys securely and supports measured boot.

**5. Run endpoint protection.** Modern **endpoint detection and response (EDR)** tools go beyond signature-based antivirus: they watch process behavior, block known-bad activity, and record telemetry for investigations. Microsoft Defender is built into Windows; organizations often add centrally managed EDR.

**6. Keep it updated.** Enable automatic updates for the OS and applications, or manage them centrally. Unsupported operating systems that no longer receive security updates should be upgraded or isolated.

## Secure boot and firmware

**UEFI Secure Boot** checks that the bootloader and early OS components are signed by trusted publishers, which blocks many **bootkits** and rootkits that load before the OS. Set a firmware (BIOS/UEFI) administrator password so the boot order and security settings cannot be changed by someone with physical access, and disable booting from USB where it is not needed.

## Platform-specific tools

| Task | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Host firewall | Windows Defender Firewall | Application firewall | ufw, firewalld, nftables |
| Disk encryption | BitLocker | FileVault | LUKS |
| Privilege elevation | UAC, separate admin account | Admin prompt, sudo | sudo |
| Application control | AppLocker, App Control for Business (WDAC) | Gatekeeper, notarization | AppArmor, SELinux |
| Central policy | Group Policy, Intune | MDM profiles | Configuration management (Ansible, etc.) |

**Application allowlisting**, such as AppLocker or App Control for Business on Windows, permits only approved programs to run. It is one of the most effective defenses against malware and unapproved software, though it takes effort to maintain.

On Linux, check file permissions carefully. Permissions are shown as read (r), write (w), and execute (x) for the owner, group, and others. A file shown as `-rw-r--r--` (644) can be read by everyone but changed only by the owner. Configuration files containing secrets should not be world-readable, and world-writable files and directories are a red flag.

## Baselines and benchmarks

Hardening one machine by hand does not scale, and machines drift from their configuration over time. Organizations define a **security baseline**: a documented, approved configuration for each type of system. **CIS Benchmarks** and **Microsoft security baselines** provide well-tested starting points. Apply the baseline automatically through Group Policy, Intune, MDM, or configuration management tools, and scan regularly to detect drift.

Test hardening changes before rolling them out. Disabling an old protocol might break a legacy application. A pilot group catches these problems early.

## Scenario: the reception PC

The reception computer at a small office runs as a local administrator account with no password, has Remote Desktop enabled, file sharing turned on, and no disk encryption. Anyone walking by could install software or copy files. A technician hardens it: creates a standard user account for reception staff, sets a strong admin password stored in the company password manager, disables Remote Desktop and file sharing, enables BitLocker with the recovery key saved centrally, confirms Defender and the firewall are on, and enables automatic screen lock after a few minutes.

## Common misconceptions

- *"Antivirus is enough."* Antivirus is one layer. Without least privilege, updates, and a firewall, malware has easy paths.
- *"Admin rights are needed for normal work."* Most daily tasks work as a standard user; elevation is needed only occasionally.
- *"Hardening is done once."* Updates, new software, and user changes cause drift, so baselines must be enforced continuously.

## Key takeaways

- Hardening reduces the attack surface by removing unneeded software, services, and privileges.
- Use standard user accounts, keep UAC or sudo prompts, and separate admin accounts.
- Enable host firewalls, full-disk encryption (BitLocker, FileVault, LUKS), and EDR.
- Secure Boot and firmware passwords protect the boot process.
- Apply documented baselines such as CIS Benchmarks centrally and check for drift.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks), accessed December 9, 2026.
- [NIST SP 800-123, Guide to General Server Security](https://csrc.nist.gov/pubs/sp/800/123/final), accessed December 9, 2026.
