## Follow connectivity through the virtual network

An Azure virtual network defines a private network boundary and address spaces. Subnets subdivide the address space and provide scopes for workloads and network controls. Routing directs traffic between networks and interfaces. Peer virtual networks when they require private connectivity across distinct virtual networks. Peering alone does not grant every application permission or automatically create transitive connectivity across multiple peerings.

Azure DNS hosts public DNS zones, and Azure Private DNS provides name resolution for private networks that are appropriately linked. DNS names should resolve to the intended public or private destination. A Private Endpoint presents a supported Azure service through a private IP address in a virtual network. Use private DNS where appropriate so clients resolve the service name to the endpoint expected by the design.

## Connect a branch office

Azure VPN Gateway can provide encrypted site-to-site tunnels over the public internet or point-to-site connections for users. ExpressRoute gives a private connection to Microsoft cloud through a connectivity provider. It is commonly chosen for predictable connectivity and bandwidth when justified. Private connectivity and encryption are separate decisions, so verify product options and organization requirements. A network design can use fallback paths where business continuity requires them.

## Compare endpoint exposure

A public endpoint is addressable through public networking, although authentication, access policies and firewalls can still restrict access. A private endpoint supplies a private address for clients with the proper network reach and DNS configuration. Creating it may not disable the public endpoint automatically. For a library document store, verify a branch client uses the private route and separately check whether the public endpoint is enabled and who can use it. Secure application access remains necessary in either case.

## Private service path

```mermaid
flowchart TD
  accTitle: Private service path
  accDescr: A branch joins the Azure virtual network through an approved private connectivity path. Its DNS resolver finds the private endpoint address. Traffic reaches the supported service through that endpoint and the service evaluates authorization.
  B["Branch client"] --> V["Approved VNet path"]
  V --> E["Private endpoint"]
  E --> S["Azure service"]
  B --> D["Private DNS resolves the service name"]
```

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Virtual Network overview](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), accessed December 9, 2026.
