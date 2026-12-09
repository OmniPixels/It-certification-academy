## Learning objectives

Explain the principles behind endpoint network diagnostics, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A managed computer can resolve an internal service name but its application still cannot connect.

## Core concepts

Netstat reports local network statistics such as listening ports or connections. Nslookup queries DNS. Tcpdump captures or reads packets and can show traffic timing and protocol details. Each tool answers a different question. An encrypted capture may show addresses and timing without exposing readable application data.

## Work through the scenario

Verify the expected DNS answer, then check whether the endpoint is connecting to it. Compare observations with a known-good machine and authorized firewall or application logs. Capture only what the approved troubleshooting scope requires, since captures may contain sensitive data. Retain the minimum useful evidence with its time and interface recorded.

## Exam focus and key takeaways

Nslookup tests DNS resolution directly.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
