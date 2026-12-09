## Learning objectives

By the end of this lesson you should be able to:

- Describe the factors that affect costs in Azure.
- Use the pricing calculator and TCO calculator for estimates.
- Describe Microsoft Cost Management capabilities, including budgets and alerts.
- Explain the purpose of tags for organizing and tracking costs.

## What drives Azure costs

Because Azure uses a consumption model, your bill reflects what you deploy and how you use it. Key cost factors:

- **Resource type:** each service has its own pricing meters. A storage account's cost depends on its type, access tier, redundancy, and operations; a VM's cost depends on its size, operating system license, and hours running.
- **Consumption:** pay-as-you-go charges for what you use. **Reservations** (one or three years) and **savings plans** offer discounts in exchange for commitment. **Spot VMs** use spare capacity cheaply but can be evicted.
- **Maintenance:** unused resources keep costing money. A deleted VM can leave behind disks, public IP addresses, and network interfaces that continue to be billed. Regularly clean up resource groups.
- **Geography:** prices vary by region because of local power, labor, and taxes.
- **Network traffic (bandwidth):** data coming **into** Azure (ingress) is generally free; data going **out** (egress) and between regions is charged, often by billing zone.
- **Subscription type:** some subscriptions, such as free trials and certain programs, include usage allowances.
- **Azure Marketplace:** third-party solutions bought through the marketplace include the vendor's charges as well as Azure infrastructure costs.

**Azure Hybrid Benefit** lets you use existing Windows Server and SQL Server licenses with Software Assurance in Azure to reduce cost.

![A diagram has three columns. The first lists cost factors: resource type and size, consumption model, region, outbound data transfer, leftover resources, and marketplace purchases. The second shows estimating tools: the pricing calculator for estimating new Azure resources and the TCO calculator for comparing on-premises costs with Azure. The third shows Cost Management: cost analysis charts grouped by tag, a budget of 2,000 dollars with alerts at 80 and 100 percent, and recommendations. Tags such as department equals branch-north and environment equals production are attached to resources so costs can be grouped.](/graphics/az/azure-cost.svg)

## Estimating before you build

The **Azure pricing calculator** estimates the cost of resources you plan to deploy. You choose services, regions, sizes, tiers, and expected usage, and the calculator shows an estimated monthly cost. It is for estimates only; actual prices depend on your agreement and usage. You can save and share estimates and export them to Excel.

The **Total Cost of Ownership (TCO) calculator** compares the cost of running on-premises infrastructure with running in Azure. You enter details of your current servers, databases, storage, and networking, plus assumptions such as power and labor costs, and it produces a report of projected savings over several years.

Use the pricing calculator for "what will these Azure resources cost?" and the TCO calculator for "what would we save by moving to Azure?"

## Microsoft Cost Management

**Microsoft Cost Management** (in the Azure portal) helps you monitor, allocate, and optimize spending:

- **Cost analysis:** explore costs over time with charts, grouped and filtered by subscription, resource group, service, location, or tag.
- **Budgets:** set a spending limit for a scope, such as a subscription or resource group, over a period. Budgets do not stop resources by default; they trigger **alerts** when spending reaches thresholds, such as 80 and 100 percent. Budgets can also trigger automation through action groups, for example to shut down development VMs.
- **Cost alerts:** budget alerts, credit alerts (when Azure credits are consumed), and department spending quota alerts for enterprise agreements.
- **Recommendations:** Azure Advisor suggests savings, such as resizing or shutting down underused VMs or buying reservations.
- **Exports:** schedule cost data exports to storage for further analysis.

## Tags

**Tags** are name-value pairs, such as `Department: BranchNorth`, `Environment: Production`, or `CostCenter: 4410`, that you attach to resources, resource groups, and subscriptions. Tags help with:

- **Cost management:** group and report costs by department, project, or environment in cost analysis.
- **Resource management:** find and act on resources with a particular tag.
- **Operations and automation:** for example, shut down all resources tagged `Environment: Dev` at night.
- **Governance and compliance:** Azure Policy can **require** certain tags or **inherit** tags from the resource group.

Tags are not automatically inherited by resources from their resource group unless you use a policy to do so. A resource can have up to 50 tags.

## Ways to reduce costs

- Right-size underused VMs and shut down development resources outside working hours.
- Use reservations or savings plans for steady workloads, and spot VMs for interruptible jobs.
- Move infrequently used data to cooler storage tiers.
- Choose regions carefully and minimize outbound data transfer.
- Delete orphaned disks, IP addresses, and test resource groups.
- Apply Azure Hybrid Benefit where you already own licenses.

## Real-world scenario

Before moving its catalog to Azure, the library uses the TCO calculator to compare five years of server costs and finds expected savings. It then uses the pricing calculator to estimate the App Service plan, SQL database, and storage. After deployment, every resource is tagged with `Branch` and `Environment`. A monthly budget for the development subscription sends an email at 80 percent and runs automation to stop development VMs at 100 percent. Cost analysis grouped by the `Branch` tag shows each branch its share of costs.

## Common misconceptions

- *"Budgets automatically stop resources."* Budgets alert by default; stopping requires configured automation.
- *"The pricing calculator gives exact invoice amounts."* It provides estimates.
- *"Deleting a VM deletes everything related to it."* Disks and IPs may remain and keep billing.

## Key takeaways

- Costs depend on resource type, consumption model, region, bandwidth, leftover resources, and marketplace purchases.
- The pricing calculator estimates Azure resources; the TCO calculator compares on-premises with Azure.
- Cost Management provides cost analysis, budgets, alerts, and recommendations.
- Tags label resources so costs and operations can be grouped by department, project, or environment.
- Reduce costs with right-sizing, reservations, tiering, cleanup, and Hybrid Benefit.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/), accessed December 9, 2026.
- [What is Microsoft Cost Management?](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management), accessed December 9, 2026.
