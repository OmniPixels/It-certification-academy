## Learning objectives

By the end of this lesson you should be able to:

- Describe the purpose of Azure Advisor and its recommendation categories.
- Describe Azure Service Health and its three parts.
- Describe Azure Monitor, including Log Analytics, alerts, and Application Insights.
- Choose the right monitoring tool for a scenario.

## Three questions, three tools

When something goes wrong, or could go better, you need answers to different questions:

- "How could my environment be better?" → **Azure Advisor**.
- "Is Azure itself having a problem that affects me?" → **Azure Service Health**.
- "What are my resources and applications doing right now?" → **Azure Monitor**.

![A diagram shows three monitoring tools. Azure Advisor gives recommendations in five categories: reliability, security, performance, operational excellence, and cost. Azure Service Health has three layers: Azure status for global service health, Service Health for services and regions you use, and Resource Health for your individual resources. Azure Monitor collects metrics and logs from applications, operating systems, Azure resources, subscriptions, and tenants. Data flows into metrics and a Log Analytics workspace, and is used by alerts with action groups that send email or run automation, by Application Insights for application performance, and by dashboards and workbooks.](/graphics/az/azure-monitoring.svg)

## Azure Advisor

**Azure Advisor** evaluates your Azure resources and makes personalized recommendations to improve them. Recommendations appear in the portal and through the API, and can be set up as notifications. Advisor groups recommendations into five categories:

- **Reliability:** ensure and improve the continuity of business-critical applications, for example by adding redundancy.
- **Security:** detect threats and vulnerabilities (fed by Defender for Cloud).
- **Performance:** improve the speed of applications.
- **Operational excellence:** improve process and workflow efficiency, resource manageability, and deployment best practices.
- **Cost:** optimize and reduce spending, such as resizing or shutting down underused VMs.

Advisor shows a score for each category and lets you postpone or dismiss recommendations that don't apply.

## Azure Service Health

**Azure Service Health** keeps you informed about the health of Azure services and your resources. It combines three views, from broad to narrow:

- **Azure status:** a global view of the health of all Azure services across all regions. It is public and useful for widespread incidents.
- **Service Health:** a personalized view of the Azure services and regions **you** use. It shows **service issues**, **planned maintenance**, **health advisories** (such as feature retirements), and **security advisories**. You can set up alerts so you're notified of issues affecting your subscriptions.
- **Resource Health:** a view of your **individual** resources, such as whether a specific VM is available. It helps determine whether a problem is caused by an Azure platform event or something you did.

Service Health keeps a history of past incidents, which helps with post-incident reviews and SLA credit claims.

## Azure Monitor

**Azure Monitor** is a platform for collecting, analyzing, and acting on data from your resources in Azure, on premises, and in other clouds. It collects data from many layers: applications, operating systems, Azure resources, subscriptions, and tenants.

Two main data types:

- **Metrics:** numerical values collected at regular intervals, such as CPU percentage or request count. Lightweight and near real-time.
- **Logs:** records of events and traces with rich detail, stored in **Log Analytics workspaces**.

### Log Analytics

**Log Analytics** is the tool in the portal where you write **Kusto Query Language (KQL)** queries against log data. You can filter, sort, and analyze records, for example finding all failed sign-ins in the last day, and visualize results in charts.

### Azure Monitor alerts

**Azure Monitor alerts** notify you when a condition is detected. Alerts can be based on **metric** values (CPU above 80 percent for 10 minutes), **log search** query results, or the **activity log** (such as when someone deletes a resource). When an alert fires, an **action group** can send email or SMS, call a webhook, or run automation such as an Azure Function or Logic App. Alerts can also be integrated with Service Health.

### Application Insights

**Application Insights**, a feature of Azure Monitor, monitors the performance and usage of web applications, whether in Azure, on premises, or in another cloud. It tracks request rates, response times, failure rates, dependency calls, page views, exceptions, and performance counters. You enable it with an SDK or automatic instrumentation. It can also send **availability tests** (synthetic requests) to check that an app responds, even when there's no real traffic.

## Real-world scenario

One morning, the library catalog is slow. The IT lead checks **Service Health** and sees no Azure incident in West Europe; **Resource Health** shows the app service is available. **Application Insights** shows the slowdown comes from a database query that started taking five seconds after a code change. A **Log Analytics** query confirms the timing. The team rolls back the change and adds an **alert** on response time with an action group that emails the on-call engineer. Later, **Advisor** recommends adding a zone-redundant database for reliability and resizing two idle VMs for cost.

## Common misconceptions

- *"Azure Monitor only works for Azure resources."* It also collects from on-premises and other clouds.
- *"Service Health and Azure status are the same."* Azure status is global; Service Health is personalized to your services and regions.
- *"Advisor fixes problems automatically."* It recommends; you decide and act.

## Key takeaways

- Azure Advisor gives recommendations in reliability, security, performance, operational excellence, and cost.
- Service Health combines Azure status (global), Service Health (your services), and Resource Health (your resources).
- Azure Monitor collects metrics and logs across applications, OS, resources, and tenants.
- Log Analytics queries logs with KQL; alerts with action groups notify or automate.
- Application Insights monitors web application performance, failures, and availability.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Azure Monitor overview](https://learn.microsoft.com/en-us/azure/azure-monitor/overview), accessed December 9, 2026.
- [Azure Service Health overview](https://learn.microsoft.com/en-us/azure/service-health/overview), accessed December 9, 2026.
