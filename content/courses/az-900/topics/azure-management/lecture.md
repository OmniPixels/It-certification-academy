## Choose an interface for the work

The Azure portal provides a browser-based graphical interface for viewing resources and carrying out management tasks. Azure Cloud Shell supplies a hosted shell environment from the browser. Use Azure CLI commands or Azure PowerShell cmdlets to automate supported operations. The commands still use your authenticated identity and its permissions. Cloud Shell is a place to run tools. Azure CLI and Azure PowerShell are the toolsets and can also run elsewhere.

## Describe infrastructure through files

Infrastructure as code (IaC) represents desired infrastructure in version-controlled files. Code review, validation, repeatable deployment and recorded changes can improve reliability. Azure Resource Manager (ARM) is Azure’s management and deployment layer. It organizes resource management at scopes and orchestrates deployments. ARM templates use a declarative JSON format. Bicep is a more concise declarative language commonly compiled for ARM deployments. A template states desired resources and properties, while the deployment process resolves their relationships.

Handle secrets outside source code and review changes before production deployments. A repeatable template can recreate infrastructure, but it cannot automatically restore application records without a separate data recovery plan. Test deployment in an appropriate scope and confirm configuration afterward.

## Manage beyond Azure

Azure Arc can bring supported machines, Kubernetes clusters and services outside Azure into Azure-style management. A library with local servers and cloud resources can use supported Arc capabilities for inventory and governance while servers remain in their existing locations. Arc does not itself migrate the workload to Azure. Verify the particular Arc agent or connected service required and plan connectivity, ownership and costs before enabling management features.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Resource Manager overview](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview), accessed December 9, 2026.
