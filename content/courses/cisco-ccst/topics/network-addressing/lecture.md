## Learning objectives

Explain the principles behind addressing and network boundaries, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

Guest devices and staff computers share a building but need different access to internal systems.

## Core concepts

IPv4 and IPv6 addresses identify network interfaces for routing. MAC addresses are used on the local link and can change or be randomized. CIDR notation describes the prefix length of an address block. Private IPv4 addresses are not normally routed on the public internet. NAT changes address or port information at a boundary, while filtering policy determines which traffic is allowed.

## Work through the scenario

Put guests and staff in distinct segments and permit only required flows across their boundary. A guest address such as 192.168.50.17 in a /24 belongs to the 192.168.50.0 network. Compare IPv4 and IPv6 policy explicitly, since enforcing one family does not automatically enforce the other. A private address does not prevent access from another network with a route.

## Exam focus and key takeaways

Segmentation supplies a boundary. Policy enforcement makes the restriction real.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
