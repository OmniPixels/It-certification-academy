## Learning objectives

By the end of this lesson you should be able to:

- Compare virtual machines, containers, and functions.
- Describe Azure Virtual Machines, Virtual Machine Scale Sets, availability sets, and Azure Virtual Desktop.
- List the resources a virtual machine needs.
- Choose between web apps, containers, and virtual machines for hosting an application.

## Three ways to run code

Azure offers a spectrum of compute options. At one end, you control everything; at the other, you supply only code.

![A diagram compares three compute types. A virtual machine contains its own full guest operating system on top of a hypervisor and gives the most control. Containers share the host operating system, package an app with its dependencies, and start in seconds. Functions run small pieces of code in response to events, with no server to manage, and are billed per execution. An arrow from left to right shows decreasing control and management effort. Below, the resources needed by a virtual machine are listed: size, disk, network interface, virtual network and subnet, public IP address if needed, and a network security group.](/graphics/az/azure-compute.svg)

| Option | What it is | Strengths | Typical use |
| --- | --- | --- | --- |
| **Virtual machines** | Emulated computers with their own OS | Full control, any software | Legacy apps, custom configurations, lift-and-shift |
| **Containers** | Lightweight, isolated app packages sharing the host OS kernel | Fast start, portable, dense | Microservices, consistent deployment across environments |
| **Functions** | Event-driven code with no server management | Scales automatically, pay per execution | Short tasks triggered by events or schedules |

## Azure Virtual Machines

**Azure Virtual Machines** are an IaaS offering. You choose the operating system (Windows or Linux), size (CPU and memory), and software, and you are responsible for configuring, patching, and maintaining the OS. VMs suit testing and development, running applications in the cloud, extending a datacenter to the cloud, and disaster recovery. You can start from a marketplace image or your own custom image.

**Resources a VM needs:**

- A **size** (CPU, memory) and an **image** (OS).
- **Disks** for the OS and data (managed disks stored in Azure Storage).
- A **network interface** connected to a **virtual network** and **subnet**.
- Optionally a **public IP address** for internet access.
- A **network security group** to filter traffic.

When you create a VM in the portal, Azure creates these related resources for you, usually in the same resource group.

## Scaling and availability for VMs

- **Virtual Machine Scale Sets** create and manage a group of identical, load-balanced VMs. The number of instances can increase or decrease automatically in response to demand or on a schedule. Scale sets suit large workloads where many identical VMs are needed.
- **Availability sets** spread VMs across **fault domains** (groups of VMs sharing a power source and network switch) and **update domains** (groups that are rebooted together during planned maintenance). This means a hardware failure or update does not take down every VM at once. Availability sets protect within a datacenter; availability zones protect across datacenters.

## Azure Virtual Desktop

**Azure Virtual Desktop** is a desktop and application virtualization service. Users access a Windows desktop and apps from almost any device, while the desktops run in Azure. Data stays in the cloud rather than on the user's device, and it supports **multi-session** Windows, where several users share one VM to reduce cost. Centralized management works with Microsoft Entra ID and MFA.

## Containers in Azure

Containers package an application with its dependencies so it runs the same everywhere. They start in seconds because they don't boot a full OS. Azure options include:

- **Azure Container Instances (ACI):** the fastest, simplest way to run a container without managing servers (PaaS).
- **Azure Container Apps:** serverless containers with built-in load balancing and scaling.
- **Azure Kubernetes Service (AKS):** orchestration for many containers, managing deployment, scaling, and healing.

## Azure Functions

**Azure Functions** runs code in response to events, such as an HTTP request, a new file in storage, a message in a queue, or a timer. Functions are serverless: Azure scales them automatically, and on the consumption plan you pay only for execution time. Functions can be **stateless** (each run independent) or **stateful** using Durable Functions.

## Application hosting options

To host a web application you can choose:

- **Azure App Service** (web apps): a fully managed PaaS for web apps, REST APIs, and mobile back ends. It supports languages such as .NET, Java, Node.js, and Python, and includes autoscaling, deployment slots, and integration with DevOps tools. This is usually the simplest choice for a standard web application.
- **Containers:** when the app is already containerized or you need consistent behavior across environments.
- **Virtual machines:** when you need full control of the OS or the app has requirements PaaS can't meet.

## Real-world scenario

The library runs three workloads. A legacy cataloging application requiring a specific OS version runs on two VMs in an availability set. The new event booking website runs on Azure App Service with autoscaling. When patrons upload profile photos, an Azure Function resizes each image. Staff working from home use Azure Virtual Desktop to reach internal apps securely without copying data to their own devices.

## Common misconceptions

- *"Containers include a full operating system."* They share the host OS kernel, which makes them light.
- *"Availability sets protect against a whole datacenter failure."* Use availability zones for that.
- *"App Service is IaaS."* It is PaaS; Azure manages the underlying servers.

## Key takeaways

- VMs give full control; containers are light and portable; functions run event-driven code serverlessly.
- A VM needs a size, image, disks, network interface, virtual network, and usually a network security group.
- Scale sets provide many identical, autoscaling VMs; availability sets spread VMs across fault and update domains.
- Azure Virtual Desktop delivers cloud-hosted Windows desktops and apps.
- App Service is the managed choice for web apps; use containers or VMs when you need more control.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Microsoft Learn: Describe Azure compute and networking services](https://learn.microsoft.com/en-us/training/modules/describe-azure-compute-networking-services/), accessed December 9, 2026.
- [Virtual Machine Scale Sets overview](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview), accessed December 9, 2026.
