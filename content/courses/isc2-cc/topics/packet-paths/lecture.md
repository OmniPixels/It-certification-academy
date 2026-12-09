## Learning objectives

By the end of this lesson you should be able to:

- Describe the seven OSI layers and the four TCP/IP layers, and map common protocols to them.
- Explain IP addressing, ports, TCP and UDP, and the TCP three-way handshake.
- Use the layered model to isolate a network problem.
- Explain what a VPN protects and what it does not.

## Follow a request from browser to server

A browser asks for a catalog page. An application protocol such as HTTPS defines the exchange. Transport identifies the application endpoint using **ports**, and TCP can supply reliable, ordered delivery. **IP addresses** identify network endpoints for routing. Ethernet or Wi-Fi delivers **frames** across a local link. Each layer relies on the layer below and adds information needed for its part of the work. This wrapping is called **encapsulation**: the application data is wrapped in a TCP segment, then an IP packet, then an Ethernet frame. The receiver unwraps the layers in reverse.

![A side-by-side diagram of the OSI and TCP/IP models. OSI layers from top: application, presentation, session, transport, network, data link, physical. TCP/IP layers: application covers the top three OSI layers, transport, internet, and link covers the bottom two. Example protocols and devices are listed beside each layer: HTTPS, DNS and SSH at application; TCP and UDP with ports at transport; IP, ICMP and routers at network; Ethernet, Wi-Fi, MAC addresses and switches at data link; cables and radio at physical. An arrow shows data being encapsulated going down and de-encapsulated going up.](/graphics/cc/packet-paths.svg)

## The models

The **OSI model** describes seven layers:

| # | OSI layer | Function | Examples |
| --- | --- | --- | --- |
| 7 | Application | Network services for applications | HTTP/HTTPS, DNS, SMTP, SSH |
| 6 | Presentation | Data format, encoding, encryption | TLS (often placed here), character encoding |
| 5 | Session | Establishing and managing sessions | Session setup and teardown |
| 4 | Transport | End-to-end delivery, ports | TCP, UDP |
| 3 | Network | Logical addressing and routing | IP, ICMP; routers |
| 2 | Data link | Delivery on the local link, MAC addresses | Ethernet, Wi-Fi; switches |
| 1 | Physical | Signals on the medium | Cables, radio, fiber |

**TCP/IP** is commonly taught as four layers: **link**, **internet**, **transport**, and **application**. The mappings are approximate: the TCP/IP application layer covers OSI layers 5 to 7, and the link layer covers OSI layers 1 and 2. A common memory aid for the OSI layers from 1 to 7 is "Please Do Not Throw Sausage Pizza Away."

## Addresses and ports

**IPv4** uses 32-bit addresses written as four decimal numbers (192.168.1.20). **IPv6** uses 128-bit addresses and commonly represents them with colon-separated hexadecimal groups (2001:db8::20). A **network prefix**, such as /24, identifies a range of addresses. A **router** forwards packets between networks using destination information. Many environments run both protocol versions, so teams should account for both in management and firewall policy.

TCP and UDP use **ports**, but IP addresses and ports answer different questions. An address helps locate an endpoint, and a transport port helps identify the service endpoint at that host. Well-known ports include 22 (SSH), 25 (SMTP), 53 (DNS), 80 (HTTP), 443 (HTTPS), and 3389 (RDP).

**TCP** is connection-oriented: it opens a connection with a **three-way handshake** (SYN, SYN-ACK, ACK), numbers data, acknowledges receipt, and retransmits losses. **UDP** is connectionless: it simply sends datagrams with no handshake or guarantee, which suits DNS queries, voice, and video. Neither encrypts data by itself.

## Use the models to isolate the symptom

When a staff workstation cannot reach a service, check the local link and address first, then name resolution, routing, and application responses. A working link light shows local connectivity at layers 1 and 2. The browser can still fail because a DNS lookup or application request fails. Thinking in layers also helps place security controls: switch port security works at layer 2, router ACLs at layers 3 and 4, and web application firewalls at layer 7.

## Understand the VPN boundary

A **VPN** uses a tunnel, often protected by encryption and peer authentication, to carry network traffic over another network. A **site-to-site VPN** can connect two branch networks. A **remote access VPN** can connect a user to permitted organization resources. IPsec and TLS are common VPN technologies. Determine the endpoints and whether all traffic (**full tunnel**) or only selected routes (**split tunnel**) use the tunnel.

A VPN protects traffic within its scope and still relies on trustworthy endpoints, correct routes, and authorization at the destination. An infected laptop on a VPN carries its infection into the network, and a VPN does not decide what the user is allowed to do once connected.

## Real-world scenario

A branch reports that staff cannot open the catalog. The technician checks layer by layer: link lights are on (physical and data link fine), workstations have valid IP addresses and can ping the gateway (network fine), but `nslookup catalog.library.local` fails. The branch's DNS forwarder lost its route to head office after a VPN tunnel dropped. Restarting the site-to-site tunnel restores DNS, and the catalog loads. Working upward through the layers found the cause in minutes.

## Common misconceptions

- *"TCP is secure because it is reliable."* Reliability is not confidentiality; encryption comes from TLS or other protocols.
- *"A VPN makes a device trustworthy."* It protects traffic in transit, not the device or what it is authorized to do.
- *"OSI and TCP/IP layers match one to one."* They map approximately; TCP/IP merges several OSI layers.

## Key takeaways

- OSI has seven layers; TCP/IP has four (link, internet, transport, application).
- Data is encapsulated going down the layers and de-encapsulated going up.
- IP addresses locate hosts; ports identify services; TCP is reliable and connection-oriented, UDP is connectionless.
- Troubleshoot from the bottom layer up, and place controls at the layer they protect.
- VPNs protect traffic within their tunnel but rely on trustworthy endpoints and authorization.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [RFC 1122, Requirements for Internet Hosts](https://www.rfc-editor.org/rfc/rfc1122), accessed December 9, 2026.
- [NIST SP 800-77 Rev. 1, Guide to IPsec VPNs](https://csrc.nist.gov/pubs/sp/800/77/r1/final), accessed December 9, 2026.
