## Learning objectives

By the end of this lesson you should be able to:

- Locate the main log sources on Windows, Linux, macOS, and network devices.
- Read a log entry and identify its timestamp, source, severity, and key fields.
- Recognize important Windows security event IDs and syslog severity levels.
- Correlate entries across sources and explain why time synchronization and central collection matter.

## Why logs matter

Logs are the record of what happened. They show who signed in, which programs ran, what changed, and which connections were allowed or blocked. During an incident, logs help answer the critical questions: when did it start, which accounts and systems were involved, and is it still happening? Without them, responders are guessing. Logs also reveal slow-moving problems, such as repeated failed sign-ins, long before they become breaches.

## Where logs live

| Source | Location or tool | Examples of what it records |
| --- | --- | --- |
| Windows | Event Viewer (`eventvwr.msc`): Security, System, Application logs | Sign-ins, account changes, service starts, application errors |
| Linux | `/var/log/` (auth.log or secure, syslog or messages), `journalctl` | SSH logins, sudo use, service events |
| macOS | Console app, unified log (`log show`) | System and application events |
| Network devices | Syslog to a server, `show logging` on Cisco IOS | Interface changes, ACL denies, configuration changes |
| Firewalls and proxies | Traffic and threat logs | Allowed and blocked connections, URLs visited |
| Applications and cloud | App logs, cloud audit logs | Data access, administrator actions |

## Anatomy of a log entry

Most entries contain the same core fields:

- **Timestamp:** when the event happened, ideally in UTC or with a time zone.
- **Source:** the host and the component that generated it.
- **Severity or level:** how important it is.
- **Event ID or message type:** a code identifying the kind of event.
- **Details:** user, process, IP addresses, ports, result (success or failure).

For example, a Linux `auth.log` line might read: `Dec  9 03:14:07 web01 sshd[2211]: Failed password for invalid user admin from 203.0.113.45 port 51122 ssh2`. It tells you the time, host (web01), process (sshd), what happened (a failed password), the attempted username (admin, which does not exist), and the source address.

![A diagram shows log sources on the left: Windows Event Viewer, Linux syslog and auth log, firewall logs, and Cisco device syslog. All feed through synchronized NTP time into a central SIEM in the middle. On the right, a correlated timeline shows four events in order: twenty failed logons from one IP, a successful logon, a new local admin account created, and a firewall allow to an unknown external address.](/graphics/ccst/system-logs.svg)

## Windows security events to know

| Event ID | Meaning |
| --- | --- |
| 4624 | Successful logon |
| 4625 | Failed logon |
| 4634 / 4647 | Logoff |
| 4648 | Logon using explicit credentials |
| 4672 | Special privileges assigned (an administrator-level logon) |
| 4720 | User account created |
| 4728 / 4732 | Member added to a security group |
| 4740 | Account locked out |
| 1102 | Security audit log cleared |
| 7045 | New service installed (System log) |

Patterns matter more than single events. Many 4625 events followed by a 4624 from the same source suggests a successful password guessing attack. A 4720 and 4732 at 3 a.m. with no change ticket suggests someone created a backdoor admin account. A 1102 is serious on its own: attackers clear logs to hide their tracks. Logon type in 4624 also helps, for example type 2 is interactive at the keyboard, type 3 is network, and type 10 is remote interactive (RDP).

## Syslog severity levels

Linux systems and network devices commonly use **syslog**, which numbers severity from 0 (most severe) to 7:

| Level | Name | Example |
| --- | --- | --- |
| 0 | Emergency | System is unusable |
| 1 | Alert | Immediate action required |
| 2 | Critical | Hardware failure |
| 3 | Error | Interface error |
| 4 | Warning | Configuration problem |
| 5 | Notice | Interface up or down, normal but significant |
| 6 | Informational | ACL match, routine messages |
| 7 | Debugging | Detailed troubleshooting output |

A Cisco message such as `%SYS-5-CONFIG_I: Configured from console by admin on vty0 (10.10.5.20)` shows facility SYS, severity 5 (notice), and that the configuration was changed by the user admin from a remote session. Configuration changes outside a change window are worth investigating.

## Correlation, time, and central collection

A single log source rarely tells the whole story. **Correlation** means lining up events from different sources by time and by shared details, such as an IP address or username, to rebuild a sequence. That only works if clocks agree, so every device should synchronize time with **NTP**. A five-minute clock difference can make an attack look as if it happened in the wrong order.

Logs stored only on the device can be deleted by an attacker or lost if the device fails. Organizations forward logs to a central **log server** or **SIEM** (security information and event management) system, which stores them securely, searches across sources, and raises alerts on suspicious patterns. Define a **retention** period that meets legal and business needs, and protect logs from modification.

**Baselining** helps too: knowing what normal looks like, such as typical sign-in times, usual admin accounts, and expected traffic volume, makes anomalies stand out.

## Scenario: the weekend sign-ins

On Monday, a technician reviews a file server's Security log. Between 02:10 and 02:14 on Saturday, there are 340 event 4625 failures for different usernames from one internal IP address, then a 4624 type 3 success for the account `svc_backup`, followed by a 4672 privileged logon. The firewall log shows the same internal IP, a reception PC, making an outbound connection to an unfamiliar address at 02:16. Together these suggest the reception PC was compromised and used to guess a service account's password. The technician escalates to the incident response process and preserves the logs.

## Common misconceptions

- *"Logs are only needed after an incident."* Regular review and alerting catch attacks in progress.
- *"More logging is always better."* Collecting everything without filtering creates noise and cost. Log what supports detection and investigation.
- *"Logs on the device are enough."* Attackers often clear local logs; central collection preserves evidence.

## Key takeaways

- Know where logs live: Event Viewer, `/var/log` and `journalctl`, device syslog, firewall logs.
- Read entries by timestamp, source, severity, event ID, and details.
- Remember key Windows IDs: 4624, 4625, 4672, 4720, 4740, 1102.
- Syslog levels run from 0 (Emergency) to 7 (Debugging).
- Synchronize time with NTP, centralize logs in a SIEM, and correlate across sources.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-92, Guide to Computer Security Log Management](https://csrc.nist.gov/pubs/sp/800/92/final), accessed December 9, 2026.
- [Microsoft Learn: Advanced security audit policy settings](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/advanced-security-audit-policy-settings), accessed December 9, 2026.
