## Choose a runtime for the application

A virtual machine gives control over a guest operating system. It is useful for software dependencies that require administrative access or for certain migrations. A VM requires a size, operating system image, disks, and networking. A network interface joins it to a subnet. Public reachability is optional and should fit the access design. Compute, disks and other attached resources can have separate costs and lifecycle decisions.

A container packages application code and its dependencies while sharing a host kernel. It can simplify consistent deployment across environments. Azure Container Instances can run containers without managing an orchestrator. Azure Container Apps can support managed application deployment and scaling. Azure Kubernetes Service provides managed Kubernetes for teams that require orchestration control. Azure Functions runs event-driven code on hosting plans suited to different traffic and resource needs.

## Know the VM options

Virtual Machine Scale Sets manage a group of VMs and can scale instance count based on demand. An availability set spreads VMs across fault and update domains when supported, reducing the chance that one hardware or maintenance event interrupts all instances. Availability zones address a larger physical boundary when supported. Azure Virtual Desktop provides managed capabilities to deliver desktops and applications to remote users. It is a distinct use case from hosting a public website.

## Compare web hosting choices

Azure App Service can host web apps on a managed platform. A container platform is appropriate when the application is already distributed as a container or needs container-specific options. VM hosting provides more operating-system control and a greater operating load. For a library, use a managed web app for a supported catalog frontend, a function for asynchronous image work and a VM only where the service requires it. Verify scaling behavior, network integration and cost for each workload.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
