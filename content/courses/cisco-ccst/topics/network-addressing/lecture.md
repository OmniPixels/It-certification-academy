## Learning objectives

By the end of this lesson you should be able to:

- Distinguish MAC addresses, IPv4 addresses, and IPv6 addresses and the layer each works at.
- Identify private, public, loopback, and link-local address ranges.
- Read a subnet mask or CIDR prefix and decide whether two hosts are on the same subnet.
- Explain how NAT, the default gateway, and network boundaries affect security.

## Why addressing matters for security

Firewall rules, access control lists, log entries, and alerts are all written in terms of addresses. If you cannot tell whether 10.20.5.14 is an internal workstation or whether 169.254.33.7 means a DHCP failure, you cannot read a log or write a rule with confidence. Addressing also defines **boundaries**: the places where traffic crosses from one trust zone to another, which is exactly where security controls belong.

## MAC addresses

A **MAC address** is a 48-bit hardware address written as six pairs of hexadecimal digits, such as 3C:22:FB:10:A4:9E. The first half usually identifies the manufacturer. MAC addresses are used only on the local network segment; routers do not forward them between networks. They can be changed in software (**MAC spoofing**), and modern phones randomize them on Wi-Fi for privacy, so a MAC address is weak evidence of identity and a weak basis for access control on its own.

## IPv4 addresses and subnets

An **IPv4 address** is 32 bits, written as four decimal numbers from 0 to 255, such as 192.168.10.25. A **subnet mask** or **CIDR prefix** says how many leading bits identify the network:

| CIDR | Mask | Addresses in subnet | Usable hosts |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |

In 192.168.10.25/24, the network is 192.168.10.0, the broadcast address is 192.168.10.255, and usable hosts are .1 through .254. Two hosts are on the same subnet if their network portions match. Hosts on the same subnet talk directly; hosts on different subnets must go through a router, usually the **default gateway**.

## Special address ranges

| Range | Purpose | What it tells you |
| --- | --- | --- |
| 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 | Private (RFC 1918) | Internal address, not routed on the internet |
| 127.0.0.0/8 | Loopback | The device itself |
| 169.254.0.0/16 | Link-local (APIPA) | The host failed to reach a DHCP server |
| 100.64.0.0/10 | Carrier-grade NAT | Shared ISP address space |
| Everything else (mostly) | Public | Globally routable on the internet |

A useful security habit: when an internal log shows traffic arriving from a private address on the internet-facing interface, something is wrong. Firewalls should drop inbound internet packets claiming private or loopback sources, because they are spoofed.

![A diagram shows a small office network. Inside, workstations on 192.168.10.0/24 and servers on 192.168.20.0/24 connect to a router acting as the default gateway. The router performs NAT and connects through a firewall to the internet using a single public address. Labels mark the boundary between the trusted internal network, a DMZ, and the untrusted internet.](/graphics/ccst/network-addressing.svg)

## NAT and its security effect

Because public IPv4 addresses ran out, most organizations use private addresses internally and **Network Address Translation (NAT)** at the edge. NAT rewrites the private source address to the router's public address on the way out and keeps a table so replies return to the right host. A common form, **PAT** (port address translation, or NAT overload), lets hundreds of devices share one public address by using different source ports.

NAT has a side effect: unsolicited inbound connections have no matching table entry, so they are dropped unless an administrator creates a **port forward**. This hides internal addresses, but NAT is not a firewall. It does not inspect traffic, and a port forward exposes the internal service completely. Security should come from explicit firewall policy, not from NAT alone.

## IPv6

**IPv6** addresses are 128 bits, written as eight groups of hexadecimal digits, such as 2001:db8:4a2c:10::25. Consecutive zero groups can be shortened with "::" once per address. Key ranges include:

- **Global unicast** (2000::/3): public, routable addresses.
- **Link-local** (fe80::/10): automatically configured on every interface; used only on the local link.
- **Unique local** (fc00::/7): roughly the IPv6 equivalent of private addresses.
- **Loopback** (::1).

IPv6 usually does not use NAT, so every device may have a globally routable address. That makes a stateful firewall essential. IPv6 is often enabled by default on operating systems even where the organization "doesn't use it," so firewall and monitoring policies must cover IPv6, not just IPv4.

## Boundaries and trust zones

A **network boundary** is where traffic passes between areas with different trust levels. Common zones include:

- **Internal (trusted):** staff workstations and internal servers.
- **DMZ (screened subnet):** public-facing servers such as a web server, separated from both the internet and the internal network.
- **Guest:** visitor Wi-Fi, allowed to reach the internet but not internal systems.
- **Management:** the subnet used to administer network devices.
- **External (untrusted):** the internet.

Routers and firewalls sit at these boundaries and enforce rules. Putting devices with different trust levels on the same subnet removes the boundary, so a compromised guest device could reach internal systems directly.

## Scenario: the APIPA workstation

A user reports "no internet." Running `ipconfig` shows an address of 169.254.71.12 with no default gateway. The link-local address means the PC never received a lease from DHCP. The technician checks the cable and switch port, then the DHCP scope. If the switch port was recently moved to a different VLAN with no DHCP relay, that explains it. This is a connectivity problem, but recognizing the range prevents wasted time chasing malware or DNS.

## Common misconceptions

- *"NAT is a firewall."* NAT drops unsolicited inbound traffic as a side effect, but it does not inspect or filter by policy.
- *"Private addresses are secure."* They are just not routed on the internet. Internal attackers and malware use them freely.
- *"We don't use IPv6, so we don't need IPv6 rules."* Hosts often have IPv6 enabled by default.

## Key takeaways

- MAC addresses work on the local link and are easy to spoof; IP addresses work across networks.
- Know RFC 1918 private ranges, loopback 127.0.0.0/8, and APIPA 169.254.0.0/16.
- A CIDR prefix defines the subnet; traffic between subnets passes through a router.
- NAT and PAT conserve addresses but are not a substitute for a firewall.
- Place controls at boundaries between trust zones: internal, DMZ, guest, management, and internet.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [RFC 1918, Address Allocation for Private Internets](https://www.rfc-editor.org/rfc/rfc1918), accessed December 9, 2026.
- [RFC 4291, IP Version 6 Addressing Architecture](https://www.rfc-editor.org/rfc/rfc4291), accessed December 9, 2026.
