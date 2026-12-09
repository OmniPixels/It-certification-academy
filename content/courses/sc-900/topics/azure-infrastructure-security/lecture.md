## Draw the connectivity and trust boundaries

Azure virtual networks and subnets support segmentation. Network security groups (NSGs) apply traffic rules at supported scopes, commonly subnet or network interface, using attributes such as protocol, addresses and ports. Azure Firewall is a managed network firewall that can enforce and log centralized traffic policies across supported designs. Plan routes and policy together. A firewall that traffic never traverses cannot enforce the intended rule.

Azure Web Application Firewall (WAF) helps protect HTTP applications against common web-layer threats through supported services and rule sets. Azure DDoS Protection addresses applicable volumetric or protocol-level distributed denial-of-service exposure for supported Azure resources. Their roles differ. Use appropriate network, application and availability controls together for a public service.

## Protect administrator paths and secrets

Azure Bastion enables supported remote administration of virtual machines over RDP or SSH without requiring the target VM to have a public IP address. Identity and VM credentials or configured sign-in permissions still matter. Confirm network and service requirements. Azure Key Vault stores and controls access to secrets, encryption keys and certificates for supported scenarios. Applications can use managed identity and scoped permissions to retrieve only what they need. Monitor access and plan rotation and recovery.

## Match the tool to an incident symptom

A public library website receives unusual HTTP requests that match known undesirable patterns. WAF can apply configured application-layer rules. A widespread traffic surge against the public address may call for DDoS protections and incident monitoring. A management workstation trying to reach a VM should use the approved private administration path, such as Bastion. A web app needing a certificate follows the Key Vault access design. Test each path under expected use and check that alerts or logs reach the proper team.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Azure Virtual Network overview](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), accessed December 9, 2026.
