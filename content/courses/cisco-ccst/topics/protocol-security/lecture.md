## Learning objectives

Explain the principles behind security properties of network protocols, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A support ticket reports that a kiosk can reach an IP address but cannot load a service by name.

## Core concepts

TCP provides ordered delivery, UDP provides datagrams, and neither transport provides confidentiality by itself. HTTP sends application data without TLS. ARP associates IPv4 addresses with local link-layer addresses. DHCP assigns network configuration and DNS resolves names. ICMP carries network feedback used for functions such as diagnostics and path management.

## Work through the scenario

Compare the kiosk's network settings with a known-good device. An unexpected DHCP gateway or DNS resolver is evidence worth checking, but it does not prove an attack. Keep management and sensitive data on authenticated, encrypted protocols, limit untrusted devices on shared segments, and use network controls that validate expected address assignments. Overly broad ICMP blocking can interfere with ordinary operation.

## Exam focus and key takeaways

DNS controls name resolution. Check expected records and resolver settings before concluding that traffic was redirected.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
