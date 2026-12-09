## Draw the trust boundaries

A public kiosk must reach the catalog but should not reach the payroll system. Place it in a separate network zone and allow only required traffic to the catalog. A virtual LAN, or VLAN, separates local broadcast domains logically. Once traffic is routed between VLANs, a firewall or equivalent control can enforce policy. Simply creating VLANs does not define which routed flows are permitted.

## Layer controls around important services

Segment the checkout application and its database. Allow the application to connect to the database on the necessary service path. Limit administrative access to a managed path, require identity checks, and log administrative changes. Protect data at rest and plan tested recovery. This is defense in depth because several different safeguards address different failure paths. A failure in one layer does not have to expose every asset.

Micro-segmentation can enforce more granular boundaries between workloads, including services on the same broad network. An AI experimentation environment can be isolated from production training data through workload rules and data access controls. Build an inventory of legitimate flows before tightening rules. Check logs and test critical service paths afterward.

## Decide access using current evidence

Zero Trust treats access as a decision for a particular resource, user or workload, and context. Network location alone is insufficient to establish trust. Authenticate identities, evaluate context, limit privileges, and revisit access when material conditions change. An employee on a managed laptop may get read access to a service. An unfamiliar device on the same office Wi-Fi may be denied that access. The network supports enforcement, while identity and resource policy help determine the decision.

## Approved paths across zones

```mermaid
flowchart TD
  accTitle: Approved paths across zones
  accDescr: A guest kiosk reaches the catalog service only. A staff workstation reaches the checkout app. The checkout app can reach the restricted database. These are separate authorized flows.
  G["Guest kiosk"] --> C["Public catalog"]
  S["Staff workstation"] --> A["Checkout application"]
  A --> D["Restricted record database"]
```

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-207, Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final), accessed December 9, 2026.
