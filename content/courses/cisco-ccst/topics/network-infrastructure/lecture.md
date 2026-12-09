## Learning objectives

Explain the principles behind network security architecture, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A city library needs to host a public catalog alongside a private circulation database.

## Core concepts

A demilitarized zone is a separated network segment for externally reachable services. A reverse proxy can receive public requests for a backend, while a forward proxy can mediate client outbound traffic. An intrusion detection system alerts on suspicious activity; an intrusion prevention system can block traffic inline. A honeypot can provide warning through interaction with a monitored decoy.

## Work through the scenario

Place the public entry point in a controlled zone and permit only necessary flows to its application dependencies. Virtual machines and cloud networks can support this design, but their isolation depends on configuration and responsibility boundaries. Record normal traffic, alert on violations, and review prevention rules before blocking traffic that could disrupt the catalog.

## Follow a request through the network

```mermaid
flowchart LR
  accTitle: Public catalog request path
  accDescr: A patron reaches a public proxy in a separated network. The firewall permits the proxy to reach the catalog application. Only the catalog application can reach its database on the approved path. A sensor watches traffic at the boundary.
  P["Patron"] --> R["Public proxy"]
  R --> F["Firewall policy"]
  F --> A["Catalog application"]
  A --> D["Protected database"]
  F -.-> S["Detection sensor"]
```

Ask which links actually need to exist. If a patron can contact the database directly, test the boundary rules before assuming the proxy provides isolation.

## Exam focus and key takeaways

Detection supplies a signal. Prevention adds enforcement.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
