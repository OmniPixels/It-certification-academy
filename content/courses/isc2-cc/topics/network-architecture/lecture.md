## Learning objectives

By the end of this lesson you should be able to:

- Explain network segmentation, VLANs, DMZs, and micro-segmentation.
- Apply defense in depth to an important service.
- Describe Zero Trust principles and how they differ from perimeter-based trust.
- Recognize network access control (NAC) and how it supports segmentation.

## Why architecture matters

A flat network, where every device can reach every other device, lets one compromised laptop reach the payroll server, the backup system, and the building controllers. Good network architecture draws **trust boundaries**: it groups systems by sensitivity and purpose, then controls the paths between groups. If an attacker gets in, architecture limits how far they can move. This sideways spread is called **lateral movement**, and limiting it is one of the most valuable things a network design can do.

## Draw the trust boundaries

A public kiosk must reach the catalog but should not reach the payroll system. Place it in a separate network zone and allow only required traffic to the catalog. A **virtual LAN (VLAN)** separates local broadcast domains logically on shared switches. Once traffic is routed between VLANs, a firewall or equivalent control can enforce policy. Simply creating VLANs does not define which routed flows are permitted.

A **demilitarized zone (DMZ)**, or screened subnet, holds services that must be reachable from the internet, such as a public website. The DMZ sits between the internet and the internal network, with firewall rules on both sides, so that a compromised public server does not give direct access to internal systems.

![A network diagram with zones separated by a firewall. The internet connects to a DMZ holding the public website. Internal zones include a guest and kiosk zone that can reach only the public catalog, a staff zone that reaches the checkout application, a server zone where the checkout application reaches a restricted database, and a management zone reachable only through an administrator jump host with MFA. A Zero Trust policy engine in the corner checks identity, device health, and context for each request.](/graphics/cc/network-architecture.svg)

Common zones include:

| Zone | Contains | Typical rule |
| --- | --- | --- |
| Internet | Untrusted networks | Inbound only to the DMZ, on required ports |
| DMZ | Public web, email gateway | No direct path to internal data |
| Guest / kiosk | Visitor and public devices | Internet and the public catalog only |
| Staff | Managed workstations | Business applications as needed |
| Server / data | Applications and databases | Only from approved application paths |
| Management | Admin interfaces | Only via a hardened jump host with MFA |

## Layer controls around important services

Segment the checkout application and its database. Allow the application to connect to the database on the necessary service path. Limit administrative access to a managed path, require identity checks, and log administrative changes. Protect data at rest and plan tested recovery. This is **defense in depth** because several different safeguards address different failure paths. A failure in one layer does not have to expose every asset.

**Micro-segmentation** can enforce more granular boundaries between workloads, including services on the same broad network, often using host-based or software-defined policy. An AI experimentation environment can be isolated from production training data through workload rules and data access controls. Build an inventory of legitimate flows before tightening rules. Check logs and test critical service paths afterward.

**Network access control (NAC)** checks devices as they connect, for example requiring 802.1X authentication and a compliant security posture, and places them in the right segment, or a quarantine segment if they fail.

## Decide access using current evidence

**Zero Trust** treats access as a decision for a particular resource, user or workload, and context. Network location alone is insufficient to establish trust. The guiding idea is "never trust, always verify." Its principles include:

- Authenticate and authorize every request explicitly, using identity, device health, and context.
- Grant least-privilege access, preferably just in time and just enough.
- Assume breach: segment, encrypt, and monitor as if an attacker is already inside.
- Revisit access when material conditions change.

An employee on a managed laptop may get read access to a service. An unfamiliar device on the same office Wi-Fi may be denied that access. The network supports enforcement, while identity and resource policy help determine the decision. In NIST's model, a **policy decision point** decides and a **policy enforcement point** allows or blocks the session.

## Approved paths across zones

```mermaid
flowchart TD
  accTitle: Approved paths across zones
  accDescr: A guest kiosk reaches the catalog service only. A staff workstation reaches the checkout app. The checkout app can reach the restricted database. These are separate authorized flows.
  G["Guest kiosk"] --> C["Public catalog"]
  S["Staff workstation"] --> A["Checkout application"]
  A --> D["Restricted record database"]
```

## Real-world scenario

Ransomware reaches one staff laptop through a malicious attachment. Because the staff zone can reach only the checkout application, and the management zone requires a jump host with MFA, the malware cannot reach the backup server or the database directly. The SOC isolates the laptop, and the incident stays contained to one device instead of the whole library.

## Common misconceptions

- *"VLANs are a security boundary by themselves."* They separate traffic; routed policy between them provides the control.
- *"Zero Trust is a product you buy."* It is an architecture and set of principles implemented with many tools.
- *"Inside the firewall means trusted."* Zero Trust assumes attackers may already be inside.

## Key takeaways

- Segmentation groups systems by trust and controls the paths between them, limiting lateral movement.
- A DMZ holds internet-facing services away from internal data.
- Defense in depth layers different controls around important services.
- Micro-segmentation and NAC enforce fine-grained, device-aware boundaries.
- Zero Trust verifies every request using identity, device, and context, and assumes breach.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final), accessed December 9, 2026.
- [CISA Zero Trust Maturity Model](https://www.cisa.gov/zero-trust-maturity-model), accessed December 9, 2026.
