## Learning objectives

By the end of this lesson you should be able to:

- Describe the Azure portal and when to use it.
- Describe Azure Cloud Shell, Azure CLI, and Azure PowerShell.
- Explain the purpose of Azure Arc.
- Describe infrastructure as code, Azure Resource Manager, and ARM templates and Bicep.

## Many ways in, one control plane

Azure offers several tools for managing resources, suited to different people and tasks. Behind all of them sits the same management layer, **Azure Resource Manager (ARM)**, so a change made in the portal is the same as one made by a script.

![A diagram shows management tools at the top: the Azure portal in a browser, Azure Cloud Shell, Azure CLI and Azure PowerShell, SDKs and REST APIs, and infrastructure as code templates in ARM JSON or Bicep. All arrows point to Azure Resource Manager in the middle, which authenticates requests with Microsoft Entra ID, checks RBAC and Policy, and then deploys resources. Below, Azure Arc extends Resource Manager to servers, Kubernetes clusters, and databases running on premises and in other clouds, so they appear and are governed like Azure resources.](/graphics/az/azure-management.svg)

## The Azure portal

The **Azure portal** is a web-based, unified console. It lets you build, manage, and monitor everything from simple web apps to complex cloud deployments through a graphical interface. You can create custom **dashboards**, configure accessibility options, and find services through search. The portal is updated continuously and requires no downtime for maintenance. It is ideal for exploring, one-off tasks, and visual monitoring, but repetitive tasks are better automated.

## Azure Cloud Shell, Azure CLI, and Azure PowerShell

**Azure Cloud Shell** is a browser-based shell experience that you can open from the portal or shell.azure.com. It is authenticated with your Azure credentials, so you're ready to work immediately, and it includes common tools preinstalled. Cloud Shell offers both **Bash** and **PowerShell** environments. Nothing needs to be installed on your computer, and an attached file share persists your files.

**Azure CLI** is a cross-platform command-line tool that uses Bash-style commands, such as `az vm create`. **Azure PowerShell** is a set of cmdlets, such as `New-AzVM`, used in PowerShell. Both do the same jobs: create, configure, and manage resources. They can be installed on Windows, macOS, and Linux, or used in Cloud Shell. Choose based on what your team knows. Command-line tools are ideal for **scripting** repetitive tasks, such as creating the same set of resources for each branch.

## Azure Arc

As organizations adopt hybrid and multi-cloud strategies, they need to manage resources outside Azure consistently. **Azure Arc** extends Azure management and governance to resources running on premises, at the edge, and in other clouds. With Arc you can manage:

- **Servers** (Windows and Linux) running anywhere.
- **Kubernetes clusters**.
- **Azure data services**, such as SQL Managed Instance, running on your infrastructure.
- **SQL Server** instances.
- **Virtual machines** in VMware vSphere and System Center environments.

Arc-enabled resources appear in the Azure portal as if they were Azure resources. You can organize them with resource groups and tags, apply **Azure Policy**, assign **RBAC**, and protect them with **Defender for Cloud**, from one place.

## Infrastructure as code

**Infrastructure as code (IaC)** means managing infrastructure through code files instead of manual clicks. The code describes what resources should exist and how they are configured. Benefits:

- **Repeatability:** deploy identical environments for development, test, and production.
- **Consistency:** fewer manual mistakes and configuration drift.
- **Version control:** store templates in source control, review changes, and roll back.
- **Speed:** deploy complex environments in minutes.

IaC can be **declarative** (describe the desired end state and let the tool work out the steps) or **imperative** (write the exact steps, as in a script). Azure templates are declarative.

## Azure Resource Manager and ARM templates

**Azure Resource Manager** is the deployment and management service for Azure. Every request, from any tool, goes through ARM, which authenticates and authorizes it, applies Policy, and then sends it to the right Azure service. ARM lets you:

- Manage infrastructure through declarative templates rather than scripts.
- Deploy, manage, and monitor resources as a **group** rather than individually.
- Redeploy consistently throughout the development lifecycle.
- Define **dependencies** so resources deploy in the correct order.
- Apply access control and tags across resources.

**ARM templates** are JSON files that define the infrastructure and configuration for a deployment. ARM templates are **declarative**, **idempotent** (deploying the same template many times gives the same result), and orchestrated, with resources deployed in parallel where possible. They can be modular, linking smaller templates together. **Bicep** is a simpler language that compiles to ARM templates and is easier to read and write.

## Real-world scenario

The library's IT lead uses the portal to explore a new service. Once settled, she writes a Bicep file that defines the branch website: an App Service plan, a web app, a storage account, and required tags. A pipeline deploys the same file for each branch, giving identical environments. A junior technician uses Cloud Shell from a borrowed laptop to restart a web app without installing anything. The branches' remaining on-premises file servers are onboarded to Azure Arc, so the same policies and Defender for Cloud protections apply to them.

## Common misconceptions

- *"Cloud Shell requires installing software."* It runs in the browser with tools preinstalled.
- *"Azure Arc moves servers into Azure."* Arc manages them where they are.
- *"Deploying a template twice creates duplicates."* ARM templates are idempotent.

## Key takeaways

- The portal is a graphical web console; dashboards and search support visual management.
- Cloud Shell provides Bash and PowerShell in the browser; Azure CLI and Azure PowerShell script tasks.
- Azure Arc extends Azure management, policy, RBAC, and security to resources outside Azure.
- Infrastructure as code makes deployments repeatable, consistent, and version-controlled.
- All tools go through Azure Resource Manager; ARM templates and Bicep are declarative and idempotent.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [What is Azure Resource Manager?](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview), accessed December 9, 2026.
- [Azure Arc overview](https://learn.microsoft.com/en-us/azure/azure-arc/overview), accessed December 9, 2026.
