## Learning objectives

By the end of this lesson you should be able to:

- Compare packet-filtering, stateful, and application-aware firewalls.
- Distinguish IDS from IPS, and signature-based from behavior-based detection.
- Describe common network attacks, including DoS, on-path, and spoofing, and the defenses for each.
- Secure Wi-Fi, Bluetooth, IoT, and industrial control systems appropriately.

## Put policy where traffic crosses a boundary

A **firewall** permits or denies traffic according to configured policy. Rules commonly refer to source, destination, protocol, and ports, are processed in order, and typically end with a default deny.

- A **packet-filtering** (stateless) firewall judges each packet on its own.
- A **stateful** firewall also tracks connections, allowing expected reply traffic according to policy.
- An **application-aware** (next-generation) firewall can identify some application traffic and apply more specific rules, such as allowing a web conferencing app but blocking file transfers.
- A **web application firewall (WAF)** sits in front of a website and blocks attacks such as SQL injection and cross-site scripting.
- **Host-based firewalls** run on individual devices and protect them on any network.

Encrypted content may limit what network devices can see. Consider privacy, visibility, and policy when deciding where to inspect traffic.

![A diagram of network defenses at a library. Traffic from the internet passes a stateful firewall and an inline IPS. An IDS receives a copy of traffic and alerts the security team. Inside, separate zones hold staff devices, a guest Wi-Fi network using WPA3, and an isolated IoT and building control segment with cameras, HVAC controllers and sensors. Callouts list common attacks: DDoS flood at the edge, on-path attacker on open Wi-Fi, and spoofed addresses, each with its defense.](/graphics/cc/network-defenses.svg)

## Detect and prevent intrusions

An **intrusion detection system (IDS)** monitors and alerts on suspicious behavior. An **intrusion prevention system (IPS)** can act on traffic it is positioned to control, because it sits inline. **Network-based** systems (NIDS/NIPS) watch traffic; **host-based** systems (HIDS/HIPS) watch activity on a single device.

**Signature detection** compares activity to known patterns; it is precise for known attacks but misses new ones. **Behavior-based** (anomaly) detection can identify unusual activity for further review, at the cost of more false positives. An AI-assisted alert measures deviation or classifies patterns. Human responders still determine whether the alert fits the service and other evidence.

## Know the common network attacks

| Attack | What happens | Key defenses |
| --- | --- | --- |
| **Denial of service (DoS)** / **DDoS** | Floods a service so legitimate users cannot reach it; DDoS uses many sources such as a botnet | Provider DDoS protection, rate limiting, redundancy, filtering |
| **On-path** (man-in-the-middle) | Attacker intercepts or alters traffic between two parties | Encryption (TLS, VPN), certificate validation, secure Wi-Fi |
| **Spoofing** | Faking an IP, MAC, email sender, or DNS response | Ingress filtering, DHCP snooping, ARP inspection, email authentication |
| **Side-channel** | Inferring secrets from timing, power use, or emissions | Hardware and software design, physical controls |
| **Malware and worms** | Self-spreading code exploiting network services | Patching, segmentation, endpoint protection |

Attacks often begin with **reconnaissance**, such as port scans, which firewalls and IDS can detect.

## Protect nearby connections

Wi-Fi travels through the air, so access and encryption depend on wireless security configuration. Use the organization's approved security mode, today **WPA3** or at least WPA2 with AES, and never WEP. Separate guest from internal access. **Enterprise** Wi-Fi can use individually authenticated credentials through 802.1X instead of one widely shared passphrase. Watch for **rogue access points** and **evil twins** that copy a legitimate network name.

Bluetooth devices also communicate over radio. Keep unnecessary radios and discoverability off, remove stale pairings, and update approved devices through their supported maintenance process.

## Respect embedded-system constraints

Connected cameras and environmental sensors are **Internet of Things (IoT)** devices. **Industrial control systems (ICS)**, including SCADA systems, monitor or control physical processes, such as heating or water treatment. Unplanned downtime or unsafe operation can be consequential, so availability and safety often come first.

Inventory devices and firmware, change default passwords, restrict access paths, separate management traffic, and coordinate updates with operations owners. Some equipment cannot run a traditional endpoint agent. In that case, segmentation, access controls, and network monitoring can improve protection without assuming the equipment behaves like a laptop.

## Real-world scenario

The library's building management system controls heating and door locks and sits on the same network as public PCs. A routine scan shows its web interface reachable from the public PC segment with a default password. The technician reports it; the facilities owner changes the password, and the network team moves the building system to its own segment, allowing access only from the facilities workstation through the firewall. An IDS rule alerts on any other attempt to reach it.

## Common misconceptions

- *"A firewall stops all attacks."* It enforces traffic policy; it cannot stop phishing, stolen credentials, or attacks over allowed ports.
- *"An IPS has no downsides."* Inline blocking can stop legitimate traffic after a false positive.
- *"IoT devices can be treated like laptops."* Many cannot run agents or be patched quickly; segmentation is essential.

## Key takeaways

- Firewalls range from stateless packet filters to stateful and application-aware firewalls; WAFs protect web apps.
- IDS alerts; IPS blocks inline. Signature detection finds known attacks; behavior detection finds anomalies.
- Know DoS/DDoS, on-path, and spoofing attacks and their defenses.
- Use WPA3 or WPA2-AES, separate guest Wi-Fi, and manage Bluetooth carefully.
- Segment IoT and ICS, change defaults, and coordinate updates with operations owners.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-41 Rev. 1, Guidelines on Firewalls and Firewall Policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final), accessed December 9, 2026.
- [NIST SP 800-82 Rev. 3, Guide to Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final), accessed December 9, 2026.
