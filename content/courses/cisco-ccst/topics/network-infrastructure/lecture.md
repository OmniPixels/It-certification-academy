## Learning objectives

By the end of this lesson you should be able to:

- Describe the security role of switches, routers, firewalls, IDS/IPS, proxies, and load balancers.
- Explain segmentation using VLANs, ACLs, a DMZ, and a dedicated management network.
- Distinguish intrusion detection from intrusion prevention, and signature-based from anomaly-based detection.
- Explain defense in depth and Zero Trust as architecture principles.

## Why architecture matters

Security tools are only effective if they sit in the right place. A firewall at the internet edge does nothing to stop malware moving from one laptop to another on the same flat network. Architecture is the plan for where devices go, how networks are divided, and where traffic is inspected. Good architecture limits how far an attacker can move after the first compromise.

## Network devices and their security roles

| Device | Works at | Security role |
| --- | --- | --- |
| Switch | Layer 2 (some Layer 3) | Connects hosts in a LAN; VLANs, port security, DHCP snooping, 802.1X |
| Router | Layer 3 | Moves traffic between networks; ACLs filter by address, protocol, and port |
| Firewall | Layers 3 to 7 | Enforces policy between zones; stateful inspection tracks connections |
| Next-generation firewall (NGFW) | Layers 3 to 7 | Adds application awareness, user identity, URL filtering, and intrusion prevention |
| IDS | Monitors a copy of traffic | Detects and alerts on suspicious activity |
| IPS | Inline | Detects and blocks suspicious activity in real time |
| Proxy | Application layer | Forwards web requests on behalf of users; filters content and logs activity |
| Load balancer | Layers 4 to 7 | Spreads traffic across servers; can terminate TLS and absorb some attacks |

A **stateful firewall** remembers connections that were started from inside, so it automatically allows the replies and blocks unsolicited inbound traffic. A **stateless** filter, such as a basic router ACL, judges each packet in isolation and needs explicit rules for return traffic.

## IDS versus IPS

An **intrusion detection system (IDS)** watches a copy of traffic, for example from a switch mirror (SPAN) port, and raises alerts. It cannot block traffic by itself, but it also cannot break the network if it fails or misfires. An **intrusion prevention system (IPS)** sits inline, so it can drop malicious traffic, but a false positive blocks legitimate traffic and a failure can interrupt service.

Detection methods:

- **Signature-based** detection matches known patterns. It is accurate for known attacks but misses new ones.
- **Anomaly-based** (behavioral) detection learns normal behavior and flags deviations. It can find new attacks but produces more false positives.

A **false positive** is an alert on harmless activity. A **false negative** is a real attack that produced no alert, which is the more dangerous error.

## Segmentation

**Segmentation** divides a network so that a problem in one part does not spread freely to the rest.

- **VLANs** separate a physical switch into logical networks, such as staff, voice, guest, printers, and cameras. Traffic between VLANs must pass through a router or firewall, where rules apply.
- **ACLs** on routers and Layer 3 switches permit or deny traffic between segments. ACLs are processed top to bottom and end with an implicit "deny all," so order matters.
- A **DMZ** (screened subnet) holds public-facing servers so a compromised web server does not sit next to internal file servers.
- A **management network** (out-of-band or a dedicated VLAN) is the only place from which device administration is allowed.
- **Microsegmentation** applies policy to individual workloads, common in data centers and cloud environments.

![A layered network diagram. The internet connects to an edge firewall with intrusion prevention. Behind it, a DMZ holds a web server. An internal firewall leads to a core switch with separate VLANs for staff, servers, guest Wi-Fi, IoT devices, and a management network. An IDS receives a mirrored copy of core traffic and sends alerts to a SIEM.](/graphics/ccst/network-infrastructure.svg)

## Defense in depth

Defense in depth layers different controls so that one failure does not lead to total compromise. In network terms, an attacker who gets past the edge firewall should still face internal segmentation, host firewalls, endpoint protection, strong authentication, and monitoring that notices unusual movement.

## Zero Trust

Traditional designs trusted anything inside the perimeter. **Zero Trust** assumes the network is already hostile: no user or device is trusted just because of its location. Every request is authenticated, authorized, and checked against policy, using signals such as user identity, device health, and location. Access is granted per application, with least privilege, and is continuously re-evaluated. Zero Trust is a strategy, not a single product; segmentation, strong identity, device compliance checks, and logging are its building blocks.

## Scenario: the flat network

A small manufacturer has every device, including office PCs, security cameras, the badge system, and production controllers, on one VLAN. Ransomware on one office PC can reach everything. A sensible redesign places cameras and IoT devices on their own VLAN with no access to office systems, puts production controllers behind an internal firewall that allows only the specific protocols they need, creates a management VLAN for switch and firewall administration, and sends logs from firewalls to a central system. Users notice almost no change, but an infection is now contained to one segment.

## Common misconceptions

- *"A strong edge firewall is enough."* Once an attacker is inside, a flat network offers no further resistance.
- *"VLANs are a security control by themselves."* VLANs separate traffic, but without filtering between them, routing simply connects them again.
- *"An IPS is always better than an IDS."* Inline blocking adds risk of outages and false-positive blocking. Many organizations use both.

## Key takeaways

- Each device has a role: switches (VLANs, port security), routers (ACLs), firewalls (zone policy), IDS (alert), IPS (block).
- Stateful firewalls track connections; stateless ACLs evaluate each packet alone.
- Signature detection finds known attacks; anomaly detection finds unusual behavior with more false positives.
- Segment with VLANs, ACLs, a DMZ, and a management network to limit lateral movement.
- Defense in depth layers controls; Zero Trust removes implicit trust based on network location.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final), accessed December 9, 2026.
- [NIST SP 800-41 Rev. 1, Guidelines on Firewalls and Firewall Policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final), accessed December 9, 2026.
