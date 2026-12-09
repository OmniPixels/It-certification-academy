## Learning objectives

By the end of this lesson you should be able to:

- Describe infrastructure as a service (IaaS), platform as a service (PaaS), and software as a service (SaaS).
- Explain how control and responsibility change across the three service types.
- Identify appropriate use cases for each service type.
- Recognize Azure services that fall into each category.

## A way to think about it

A common analogy compares service types to getting a meal. With **IaaS**, you rent a fully equipped kitchen: the building and appliances are provided, but you shop, cook, and clean. With **PaaS**, you use a meal-kit service: the ingredients and recipe arrive ready, and you only prepare the dish. With **SaaS**, you go to a restaurant: you choose from the menu and eat. Each step up gives you less to manage and less control over details.

![A diagram shows three stacks side by side for IaaS, PaaS, and SaaS. Each stack has layers from data at the top, then application, runtime and middleware, operating system, virtualization, servers, storage, and networking at the bottom. In IaaS the customer manages data through the operating system and the provider manages virtualization and below. In PaaS the customer manages data and the application, and the provider manages runtime and below. In SaaS the provider manages everything except the customer's data, users, and settings. An arrow beneath shows increasing customer control toward IaaS and increasing provider management toward SaaS.](/graphics/az/service-models.svg)

## Infrastructure as a service (IaaS)

**IaaS** is the most flexible category. The provider maintains the physical hardware, network connectivity, physical security, and virtualization. The customer is responsible for everything else: installing and configuring the operating system, patching it, configuring the network and firewall, and managing applications and data. You are essentially renting hardware in a data center.

Examples in Azure include **Azure Virtual Machines**, virtual networks, and managed disks.

Use cases:

- **Lift-and-shift migration:** moving existing on-premises servers to the cloud with minimal change, running them on VMs.
- **Testing and development:** quickly creating and tearing down environments with specific configurations.
- **Specialized software** that needs a particular operating system or configuration not available in PaaS.

## Platform as a service (PaaS)

**PaaS** is a middle ground. The provider maintains the physical infrastructure, operating systems, middleware, development tools, and runtime. The customer focuses on the application code and its data and configuration. You don't worry about licensing or patching operating systems and databases.

Examples in Azure include **Azure App Service** (web apps), **Azure SQL Database**, **Azure Functions**, and **Azure Kubernetes Service**, where Microsoft manages the control plane.

Use cases:

- **Development framework:** developers build and deploy applications quickly using built-in components, scaling, and high availability.
- **Analytics or business intelligence:** analyze data with managed tools without maintaining servers.
- **Web applications** that need autoscaling and deployment slots without OS management.

## Software as a service (SaaS)

**SaaS** is the most complete cloud service model. The provider delivers a finished application that customers use, typically through a web browser. Email, financial software, messaging apps, and connectivity software are common examples. Microsoft 365 is a SaaS offering. The customer is responsible for the data they put into the system, the devices that connect, and the users that have access. Everything else is the provider's job.

Use cases:

- **Email and messaging** for staff.
- **Business productivity** applications such as document editing and collaboration.
- **Finance, expense tracking, and customer relationship management** tools.

## Choosing the right model

| Need | Best fit |
| --- | --- |
| Full control over the operating system and installed software | IaaS |
| Move existing servers quickly with few changes | IaaS |
| Build and deploy a custom web app without managing servers | PaaS |
| Use a ready-made email or office application | SaaS |
| Least management effort for a standard business function | SaaS |

Ask three questions when choosing: How much control do we need over the operating system and installed software? How much time can our team spend on patching and maintenance? Does a ready-made product already meet the need? If a SaaS product fits, it is usually the least effort. If you are building something custom, PaaS lets developers concentrate on code. If neither works, IaaS gives full control.

The more you move from IaaS to SaaS, the less you manage and the less you can customize. Organizations often combine models: a library might run a legacy cataloging app on IaaS virtual machines, build its new event booking site on PaaS, and use SaaS for staff email.

## Real-world scenario

The library has three needs. Its old cataloging software requires a specific Windows Server version and custom drivers, so the team lifts it onto Azure Virtual Machines (IaaS) and keeps patching the OS. Its developers are building a new event booking site and want to focus on code, so they deploy it to Azure App Service with Azure SQL Database (PaaS). Staff email moves to Microsoft 365 (SaaS), where the library manages user accounts, MFA, and retention settings, while Microsoft runs the service.

## Common misconceptions

- *"SaaS means the customer has no security duties."* Users, data, devices, and settings remain the customer's responsibility.
- *"PaaS gives full control of the operating system."* The provider manages the OS in PaaS.
- *"IaaS is always cheaper."* IaaS needs more management effort, which also costs money.

## Key takeaways

- IaaS: provider runs hardware and virtualization; customer manages OS, apps, and data. Most control.
- PaaS: provider also runs OS, middleware, and runtime; customer manages apps and data.
- SaaS: provider runs the whole application; customer manages data, users, devices, and settings.
- IaaS suits lift-and-shift and custom configurations; PaaS suits app development; SaaS suits standard business tools.
- Moving from IaaS to SaaS trades control for less management.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Microsoft Learn: Describe cloud service types](https://learn.microsoft.com/en-us/training/modules/describe-cloud-service-types/), accessed December 9, 2026.
- [Azure: What is IaaS?](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-iaas), accessed December 9, 2026.
