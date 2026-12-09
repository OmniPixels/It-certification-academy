## Learning objectives

By the end of this lesson you should be able to:

- Read and order simple firewall and ACL rules, including the implicit deny.
- Compare site-to-site and remote-access VPNs, and IPsec and TLS VPNs, including split tunneling.
- Explain network access control (NAC) with 802.1X and posture assessment.
- Apply switch port security features to control physical network access.

## Controlling who reaches what

The previous lessons explained where boundaries belong. This lesson covers the tools that enforce them: firewall rules decide which traffic may cross a boundary, VPNs extend the network securely to remote users and sites, and network admission controls decide which devices may plug in or connect in the first place.

## Firewall and ACL rules

A rule typically matches on **source address**, **destination address**, **protocol**, **destination port**, and an **action** (permit or deny). Rules are processed **top to bottom**, and the **first match wins**. Every Cisco ACL and most firewall policies end with an **implicit deny**: anything not explicitly permitted is dropped.

Consider this inbound policy for a DMZ web server at 203.0.113.10:

| # | Source | Destination | Protocol/port | Action |
| --- | --- | --- | --- | --- |
| 1 | Any | 203.0.113.10 | TCP 443 | Permit |
| 2 | 198.51.100.0/24 (admin office) | 203.0.113.10 | TCP 22 | Permit |
| 3 | Any | 203.0.113.10 | TCP 22 | Deny and log |
| — | Any | Any | Any | Implicit deny |

If rules 2 and 3 were swapped, rule 3 would match the admin office first and block it. A rule such as "permit any any" placed near the top would make every rule below it useless.

Good practice for rules:

- **Default deny:** permit only what is needed.
- **Be specific:** narrow source, destination, and ports. Avoid "any" where you can.
- **Filter egress too:** outbound rules can stop malware from reaching command-and-control servers and prevent internal hosts from sending email directly to the internet.
- **Log** denied traffic and important permits.
- **Review** rules regularly and remove ones nobody can justify.

## VPNs

A **virtual private network (VPN)** creates an encrypted tunnel across an untrusted network.

- A **site-to-site VPN** connects two networks, such as a branch and head office, router to router or firewall to firewall. Users do not run any software.
- A **remote-access VPN** connects an individual device to the organization's network using client software.

Two common technologies:

| | IPsec VPN | TLS (SSL) VPN |
| --- | --- | --- |
| Works at | Network layer | Transport/application layer |
| Typical use | Site-to-site; also remote access | Remote access, often through a client or browser |
| Firewall friendliness | Uses IKE (UDP 500, 4500) and ESP | Uses TCP or UDP 443, rarely blocked |

IPsec's **ESP** provides encryption and integrity; its **AH** provides integrity only and is rarely used today.

**Full tunnel** sends all of a remote user's traffic through the VPN, so it passes through company security controls. **Split tunnel** sends only company-bound traffic through the VPN and lets other traffic go directly to the internet. Split tunneling saves bandwidth but means the device's internet traffic is not inspected by company controls.

VPN gateways are high-value targets exposed to the internet. Keep them patched quickly, require MFA for remote-access users, and monitor their logs.

![A diagram shows a head office firewall connected by an IPsec site-to-site tunnel to a branch router, and a remote worker's laptop connected by a TLS remote-access VPN with MFA. At the office edge, a switch performs 802.1X network admission: a compliant laptop is placed on the staff VLAN, while an unknown device is placed on a quarantine VLAN.](/graphics/ccst/secure-network-access.svg)

## Network access control (NAC)

**NAC** decides whether a device may join the network, and with what access.

- **802.1X** is port-based authentication. The device (the **supplicant**) sends credentials to the switch or AP (the **authenticator**), which passes them to a RADIUS server (the **authentication server**). Until the device authenticates, the port allows only authentication traffic.
- **Posture assessment** checks the device's health: is the operating system patched, is endpoint protection running, is the disk encrypted? A non-compliant device can be sent to a **quarantine** or **remediation VLAN** where it can only reach update servers.
- **MAC Authentication Bypass (MAB)** lets devices that cannot run 802.1X, such as printers, authenticate by MAC address. Because MACs can be spoofed, these devices should receive only the narrow access they need.

## Switch port security

Physical ports in reception areas and meeting rooms are easy to plug into. Switch features help:

- **Shut down unused ports** and put them in an unused VLAN.
- **Port security** limits the number of MAC addresses on a port and can learn the allowed MAC ("sticky"). A violation can **shut down** the port (err-disable), **restrict** (drop and log), or **protect** (drop silently).
- **BPDU Guard** shuts a port if someone connects a switch to an access port.
- Combine with **DHCP snooping** and **Dynamic ARP Inspection** from the protocol security lesson.

## Scenario: the meeting room port

A visitor plugs a laptop into a meeting room wall port and immediately gets an internal address. To fix this, the network team enables 802.1X on access ports. Staff laptops authenticate with certificates and land on the staff VLAN. Unknown devices are placed on a guest VLAN with internet-only access. Printers use MAB and are restricted to the print server. Unused ports are shut down.

## Common misconceptions

- *"The firewall processes the best matching rule."* Most firewalls and all Cisco ACLs use the first match.
- *"A VPN makes the device secure."* A VPN protects traffic in transit. An infected laptop on a VPN brings its infection with it.
- *"MAB is as strong as 802.1X."* MAB relies on MAC addresses, which can be spoofed.

## Key takeaways

- Firewall and ACL rules are read top to bottom; first match wins; an implicit deny ends the list.
- Default deny, be specific, filter egress, log, and review rules.
- Site-to-site VPNs join networks; remote-access VPNs connect users. IPsec suits site-to-site; TLS VPNs pass easily through firewalls.
- 802.1X with RADIUS authenticates devices at the port; posture checks can quarantine unhealthy devices.
- Shut down unused ports and use port security and BPDU Guard on access ports.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-41 Rev. 1, Guidelines on Firewalls and Firewall Policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final), accessed December 9, 2026.
- [NIST SP 800-77 Rev. 1, Guide to IPsec VPNs](https://csrc.nist.gov/pubs/sp/800/77/r1/final), accessed December 9, 2026.
