## Learning objectives

By the end of this lesson you should be able to:

- Describe Azure DDoS Protection, Azure Firewall, and Azure Web Application Firewall.
- Describe network segmentation with virtual networks and network security groups.
- Describe Azure Bastion for secure VM access.
- Describe Azure Key Vault for secrets, keys, and certificates.

## Layered network protection

Azure provides a set of services that protect workloads at different points, from the internet edge down to individual virtual machines. Together they implement defense in depth for infrastructure.

![A network diagram of a library web application in Azure. Internet traffic first meets Azure DDoS Protection, then Azure Web Application Firewall on Application Gateway, which inspects HTTP requests for attacks such as SQL injection. Behind it, a hub virtual network holds Azure Firewall, which controls traffic between networks and to the internet using rules and threat intelligence. A spoke virtual network is segmented into a web subnet and a database subnet, each with a network security group allowing only required ports. Administrators reach virtual machines through Azure Bastion over TLS in the browser, without public IP addresses. The application reads secrets, keys, and certificates from Azure Key Vault using a managed identity.](/graphics/sc/azure-infrastructure-security.svg)

## Azure DDoS Protection

A **distributed denial-of-service (DDoS)** attack tries to overwhelm resources so legitimate users can't reach them, using huge volumes of traffic from many sources. Attacks can target volume (flooding bandwidth), protocols (exhausting server or firewall resources), or resources and applications (overloading web servers).

**Azure DDoS Protection** analyzes network traffic, detects attacks, and mitigates them before they reach your service. Every Azure property is protected by Azure's **infrastructure-level** DDoS protection at no extra cost. **DDoS Network Protection** and **DDoS IP Protection** add tuned, adaptive mitigation for your public IPs, attack analytics and alerts, and, for Network Protection, rapid-response support and cost protection for scale-out during an attack.

## Azure Firewall

**Azure Firewall** is a managed, cloud-based network security service that protects Azure virtual network resources. It is a fully stateful firewall as a service with built-in **high availability** and unrestricted cloud **scalability**. Features include:

- **Network and application rules** to filter traffic by IP, port, protocol, and fully qualified domain name.
- **Threat intelligence-based filtering** to alert on and deny traffic from known malicious IPs and domains.
- **Outbound SNAT and inbound DNAT** for address translation.
- Central management with **Azure Firewall Manager** across many networks.
- In the **Premium** tier, **TLS inspection**, **IDPS** (intrusion detection and prevention), URL filtering, and web categories.

Azure Firewall is usually deployed in a central **hub** virtual network, with spoke networks routing traffic through it.

## Azure Web Application Firewall (WAF)

A **Web Application Firewall (WAF)** provides centralized protection for web applications against common exploits and vulnerabilities, such as **SQL injection** and **cross-site scripting**. It uses managed rule sets based on the **OWASP** core rules and can add custom rules and bot protection. WAF can be deployed with **Azure Application Gateway**, **Azure Front Door**, and **Azure CDN**. Because protection is centralized, a new vulnerability can be patched at the WAF without changing every application.

## Network segmentation with virtual networks

**Segmentation** divides a network into smaller parts to limit the damage if one part is compromised and to control traffic between them. In Azure, **virtual networks** provide isolation by default: resources in one VNet can't talk to another VNet unless you connect them, for example by peering. Inside a VNet, **subnets** separate tiers such as web, application, and database. Segmentation supports Zero Trust's "assume breach" principle by limiting lateral movement.

## Network security groups (NSGs)

A **network security group** filters network traffic to and from Azure resources in a virtual network. An NSG contains **inbound** and **outbound** security rules, each defined by:

- **Name** and **priority** (lower numbers are processed first).
- **Source** and **destination** (IP address, service tag, or application security group).
- **Protocol** (TCP, UDP, any) and **port range**.
- **Action**: allow or deny.

NSGs can be associated with subnets and network interfaces. Azure adds **default rules** that allow traffic within the virtual network and from the Azure load balancer, allow outbound internet traffic, and deny all other inbound traffic. NSGs filter at layers 3 and 4; Azure Firewall adds application-level and threat-intelligence filtering across networks. They are complementary.

## Azure Bastion

Exposing RDP (port 3389) or SSH (port 22) to the internet is a common attack target. **Azure Bastion** is a fully managed service that provides secure, seamless RDP and SSH connectivity to VMs directly from the Azure portal (or native client) over **TLS on port 443**. VMs don't need public IP addresses, agents, or special client software. Bastion is deployed into its own subnet in the virtual network and protects against port scanning, while being hardened and kept up to date by Microsoft.

## Azure Key Vault

**Azure Key Vault** is a cloud service for securely storing and accessing secrets. It helps solve:

- **Secrets management:** store tokens, passwords, API keys, and connection strings securely.
- **Key management:** create and control encryption keys used to encrypt data.
- **Certificate management:** provision, manage, and deploy TLS/SSL certificates.

Key Vault centralizes secrets so they aren't stored in application code. Access is controlled with Entra ID authentication and **Azure RBAC** or vault access policies, and every access is **logged** for monitoring. Keys can be protected by software or by **FIPS 140-validated hardware security modules (HSMs)**. Applications typically use a **managed identity** to read secrets without any stored credentials.

## Real-world scenario

The library's catalog website sits behind Azure Front Door with WAF, blocking SQL injection attempts. The public IP of its gateway is covered by DDoS Network Protection. Spoke networks route outbound traffic through Azure Firewall in the hub, which blocks connections to known malicious domains. NSGs allow only the web subnet to reach the database subnet on its port. Administrators connect to VMs through Azure Bastion, so no RDP ports are open. The web app's managed identity reads the database connection string from Key Vault, and the TLS certificate renews automatically there.

## Common misconceptions

- *"NSGs and Azure Firewall do the same job."* NSGs filter at the subnet or NIC; Azure Firewall is a central, stateful, threat-aware firewall.
- *"A WAF replaces a network firewall."* WAF protects web apps at layer 7; network firewalls control broader traffic.
- *"Secrets in configuration files are fine if the repo is private."* Store them in Key Vault instead.

## Key takeaways

- DDoS Protection mitigates volumetric, protocol, and application-layer floods.
- Azure Firewall is a managed, stateful firewall with threat intelligence and central management.
- WAF protects web apps from exploits like SQL injection and cross-site scripting.
- VNets and subnets segment networks; NSGs allow or deny traffic by rule priority.
- Azure Bastion gives RDP and SSH over TLS without public IPs; Key Vault protects secrets, keys, and certificates.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Azure Firewall?](https://learn.microsoft.com/en-us/azure/firewall/overview), accessed December 9, 2026.
- [About Azure Key Vault](https://learn.microsoft.com/en-us/azure/key-vault/general/overview), accessed December 9, 2026.
