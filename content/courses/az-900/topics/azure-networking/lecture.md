## Learning objectives

By the end of this lesson you should be able to:

- Explain the purpose of Azure virtual networks and subnets.
- Describe virtual network peering and Azure DNS.
- Compare Azure VPN Gateway and ExpressRoute for connecting on-premises networks.
- Define public and private endpoints.

## Azure virtual networks

An **Azure Virtual Network (VNet)** lets Azure resources, such as VMs, communicate with each other, with the internet, and with on-premises networks. It is your private network in Azure, scoped to a single region and a single subscription. Virtual networks provide:

- **Isolation and segmentation:** you define a private IP address range (for example 10.1.0.0/16) and divide it into **subnets** (for example 10.1.1.0/24 for web servers and 10.1.2.0/24 for databases).
- **Internet communication:** resources can reach the internet, and you can allow inbound access by assigning a public IP address or placing resources behind a public load balancer.
- **Communication between Azure resources:** VMs and services in a VNet can talk to each other privately.
- **Communication with on-premises resources:** through VPN or ExpressRoute.
- **Routing:** Azure routes traffic between subnets and networks by default, and you can override routes with route tables.
- **Filtering:** **network security groups (NSGs)** allow or deny traffic to subnets and network interfaces based on source, destination, port, and protocol. **Azure Firewall** provides a managed, stateful firewall for whole networks.

![A network diagram. On the left is an on-premises library network connected to Azure in two ways: a VPN gateway tunnel over the internet, and a private ExpressRoute connection through a connectivity provider. In Azure, a hub virtual network in West Europe contains a gateway subnet. It is peered with a spoke virtual network that has a web subnet and a database subnet, each protected by a network security group. Azure DNS resolves the library's domain names. A storage account is reachable through a private endpoint with a private IP address in the database subnet instead of its public endpoint.](/graphics/az/azure-networking.svg)

## Virtual network peering

**Peering** connects two virtual networks so that resources in each can communicate using private IP addresses. Traffic between peered networks travels over the Microsoft backbone network, never the public internet. Peering can connect networks in the same region or, with **global peering**, in different regions. Peering is not transitive by default: if A is peered with B and B with C, A and C cannot talk unless they are peered or routed through a hub.

A common design is **hub and spoke**: a central hub network holds shared services such as the VPN gateway and firewall, and workload networks (spokes) peer with it.

## Azure DNS

**Azure DNS** hosts DNS domains in Azure, providing name resolution using Microsoft's global network of name servers. You manage DNS records with the same credentials, tools, billing, and support as other Azure services. It supports **private DNS zones** for name resolution within virtual networks, so internal servers can use friendly names, and **alias records** that point directly at Azure resources such as a public IP. Azure DNS does not register domain names; you buy a domain from a registrar and host its records in Azure DNS.

## Connecting to on-premises networks

**Azure VPN Gateway** sends encrypted traffic between an Azure virtual network and an on-premises location over the **public internet**, using IPsec/IKE. Types include:

- **Site-to-site:** connects an on-premises network to Azure.
- **Point-to-site:** connects individual devices to Azure.
- **Network-to-network:** connects VNets to each other.

You can deploy gateways in active-active or zone-redundant configurations for higher availability.

**Azure ExpressRoute** extends on-premises networks into the Microsoft cloud over a **private connection** provided by a connectivity partner. ExpressRoute traffic does **not** go over the public internet, so it offers more reliability, faster speeds, consistent latency, and higher security than typical internet connections. It can connect to Azure services and Microsoft 365. It costs more and takes longer to set up.

| Feature | VPN Gateway | ExpressRoute |
| --- | --- | --- |
| Path | Encrypted tunnel over public internet | Private connection through a provider |
| Speed and latency | Variable | Higher bandwidth, consistent latency |
| Setup and cost | Quick, lower cost | Longer setup, higher cost |
| Typical use | Branch offices, remote workers, smaller workloads | Large data transfers, critical workloads, regulatory needs |

## Public and private endpoints

Many Azure PaaS services, such as Azure Storage and Azure SQL Database, are reachable by default through a **public endpoint**: a public IP address or URL that can be accessed over the internet, subject to the service's authentication and firewall rules.

A **private endpoint** is a network interface with a **private IP address** from your virtual network that connects privately to a service, powered by **Azure Private Link**. Traffic travels over the Microsoft backbone, and you can disable public network access entirely so the service is reachable only from your network.

## Real-world scenario

The library builds a hub VNet with a VPN Gateway connecting to its main building and peers a spoke VNet for the catalog application. The spoke has a web subnet and a database subnet; an NSG lets only the web subnet reach the database on its port. The catalog's storage account uses a private endpoint, and public access is disabled. Staff resolve internal names through an Azure private DNS zone. Later, when the archive digitization project moves terabytes of images, the library considers ExpressRoute for consistent bandwidth.

## Common misconceptions

- *"ExpressRoute is a VPN over the internet."* It uses a private connection that does not traverse the public internet.
- *"Peering is transitive."* Two spokes peered to a hub cannot talk directly by default.
- *"Azure DNS lets me buy domain names."* It hosts DNS records; domains are bought from registrars.

## Key takeaways

- Virtual networks give Azure resources private, segmented networking divided into subnets.
- NSGs filter traffic; peering connects VNets privately over the Microsoft backbone.
- Azure DNS hosts public and private DNS zones.
- VPN Gateway uses encrypted tunnels over the internet; ExpressRoute uses a private, dedicated connection.
- Public endpoints are reachable over the internet; private endpoints use a private IP in your VNet.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Virtual Network overview](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), accessed December 9, 2026.
- [What is a private endpoint?](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview), accessed December 9, 2026.
