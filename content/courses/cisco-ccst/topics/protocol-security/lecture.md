## Learning objectives

By the end of this lesson you should be able to:

- Place common protocols in the TCP/IP model and explain what TCP and UDP provide.
- Identify common protocols and their default ports.
- Choose a secure replacement for each insecure cleartext protocol.
- Explain security weaknesses in ARP, DHCP, and DNS and the controls that address them.

## Why protocol security matters

Many protocols used today were designed decades ago for small, trusted networks. They send data, including passwords, in **cleartext** that anyone capturing traffic can read. Knowing which protocols are risky, what port they use, and what secure version replaces them lets you write sensible firewall rules, spot dangerous services in a scan, and harden devices.

## The TCP/IP model in brief

| Layer | Purpose | Examples |
| --- | --- | --- |
| Application | Services users and programs talk to | HTTP, DNS, SSH, SMTP |
| Transport | End-to-end delivery between programs, identified by ports | TCP, UDP |
| Internet | Addressing and routing between networks | IP, ICMP |
| Network access | Delivery on the local link | Ethernet, Wi-Fi, ARP |

**TCP** is connection-oriented. It uses a three-way handshake (SYN, SYN-ACK, ACK), numbers each segment, and retransmits lost data, so it suits web pages, email, and file transfers. **UDP** is connectionless and has no handshake or retransmission, so it is faster and suits DNS lookups, voice, video, and time sync. Because UDP has no handshake, source addresses are easy to spoof, which attackers use in reflection and amplification DDoS attacks.

## Common ports and their secure replacements

![A table-style diagram pairs insecure cleartext protocols on the left with secure replacements on the right: Telnet 23 to SSH 22, HTTP 80 to HTTPS 443, FTP 20 and 21 to SFTP 22 or FTPS, SNMP version 1 and 2c on 161 to SNMP version 3, POP3 110 and IMAP 143 to their TLS versions 995 and 993, and LDAP 389 to LDAPS 636.](/graphics/ccst/protocol-security.svg)

| Insecure protocol | Port | Risk | Secure choice | Port |
| --- | --- | --- | --- | --- |
| Telnet | TCP 23 | Remote login in cleartext, including passwords | SSH | TCP 22 |
| HTTP | TCP 80 | Web traffic readable and modifiable | HTTPS (HTTP over TLS) | TCP 443 |
| FTP | TCP 20, 21 | Credentials and files in cleartext | SFTP (over SSH) or FTPS | TCP 22 or 990 |
| SNMP v1/v2c | UDP 161, 162 | Community strings sent in cleartext | SNMPv3 with authentication and encryption | UDP 161, 162 |
| POP3 / IMAP | TCP 110 / 143 | Mail credentials in cleartext | POP3S / IMAPS | TCP 995 / 993 |
| LDAP | TCP 389 | Directory queries and binds exposed | LDAPS or LDAP with StartTLS | TCP 636 |

Other ports worth knowing: DNS uses UDP and TCP 53, DHCP uses UDP 67 and 68, SMTP uses TCP 25 between mail servers and 587 for authenticated submission, RDP uses TCP 3389, NTP uses UDP 123, and Syslog commonly uses UDP 514. RDP and SMB (TCP 445) should never be exposed directly to the internet; both have been abused by worms and ransomware.

Changing a service to a non-standard port does not secure it. Scanners identify services by how they respond, not just by port number. Replace the protocol or restrict who can reach it.

## Weaknesses in core local network protocols

**ARP** (Address Resolution Protocol) maps IP addresses to MAC addresses on a local network. ARP has no authentication, so an attacker can send forged replies claiming to be the default gateway. Traffic then flows through the attacker, creating an on-path attack. Cisco switches can use **Dynamic ARP Inspection** to drop ARP replies that do not match known bindings.

**DHCP** hands out IP addresses, gateways, and DNS servers automatically. A **rogue DHCP server** can give clients a malicious gateway or DNS server. **DHCP snooping** on switches allows DHCP server replies only from trusted ports, such as the uplink toward the real server.

**DNS** translates names into IP addresses. Attackers can poison caches or spoof responses to send users to fake sites. **DNSSEC** adds digital signatures to DNS records so resolvers can verify them, and encrypted DNS (DNS over HTTPS or DNS over TLS) stops eavesdropping on lookups. Monitoring DNS logs also helps detect malware contacting command-and-control domains.

**ICMP** carries diagnostic messages such as ping. It is useful for troubleshooting, but unrestricted ICMP from the internet can help attackers map a network. Many organizations allow the ICMP types needed for path MTU discovery and troubleshooting while blocking the rest at the perimeter.

## Scenario: the switch audit

A port scan of a branch office shows TCP 23 open on every switch and SNMP v2c with the community string "public." Both expose administrative credentials in cleartext and allow anyone on the network to read device configurations. The recommended fix is to disable Telnet and enable SSH version 2, replace SNMP v2c with SNMPv3 using authentication and privacy, and restrict management access to a dedicated management subnet with an access control list.

## Common misconceptions

- *"Internal traffic is safe, so cleartext protocols are fine inside the network."* Attackers who get inside, and malicious insiders, can capture internal traffic.
- *"UDP is insecure and TCP is secure."* Neither provides encryption. TCP adds reliability, not confidentiality.
- *"Moving SSH to port 2222 makes it secure."* Obscurity reduces noise from automated scans but does not replace strong authentication.

## Key takeaways

- TCP is reliable and connection-oriented; UDP is fast and connectionless and easy to spoof.
- Replace Telnet with SSH, HTTP with HTTPS, FTP with SFTP or FTPS, and SNMP v1/v2c with SNMPv3.
- Know common ports: 22, 23, 25, 53, 67/68, 80, 110, 123, 143, 161, 389, 443, 445, 636, 993, 995, 3389.
- ARP, DHCP, and DNS lack built-in authentication; use Dynamic ARP Inspection, DHCP snooping, and DNSSEC or encrypted DNS.
- Never expose RDP or SMB directly to the internet.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [IANA Service Name and Transport Protocol Port Number Registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml), accessed December 9, 2026.
- [CISA Secure by Design](https://www.cisa.gov/resources-tools/resources/secure-by-design), accessed December 9, 2026.
