## Learning objectives

By the end of this lesson you should be able to:

- Explain high availability and service-level agreements (SLAs).
- Distinguish vertical from horizontal scaling and scalability from elasticity.
- Describe the reliability and predictability benefits of the cloud.
- Describe the security, governance, and manageability benefits of the cloud.

## High availability

**High availability** means a service stays accessible for the maximum possible time, even when components fail. Azure achieves this through redundant hardware, availability zones, and services designed to fail over automatically.

Availability is measured and promised in a **service-level agreement (SLA)**, which states the uptime Microsoft commits to for a service, usually as a percentage, and the service credits it provides if it misses the commitment. Each additional "nine" sharply reduces allowed downtime:

| SLA | Maximum downtime per month (about) |
| --- | --- |
| 99% | 7.2 hours |
| 99.9% | 43.2 minutes |
| 99.95% | 21.6 minutes |
| 99.99% | 4.3 minutes |

An SLA usually depends on how you deploy: a single virtual machine has a lower SLA than VMs spread across availability zones. When an application depends on several services, its overall availability is lower than any one of them, because a failure in any dependency can stop it.

![A diagram with four panels. High availability: two servers in different availability zones behind a load balancer, with an SLA of 99.99 percent. Scaling: vertical scaling makes one server bigger by adding CPU and memory; horizontal scaling adds more servers of the same size. Elasticity: a graph where capacity automatically follows demand up during a busy afternoon and back down at night. Predictability: performance and cost forecasts using autoscale, budgets, and the pricing calculator.](/graphics/az/cloud-benefits.svg)

## Scalability and elasticity

**Scalability** is the ability to adjust resources to meet demand. If demand grows, you add resources; when it falls, you remove them so you are not paying for idle capacity.

- **Vertical scaling** (scaling up or down) changes the size of a resource, for example adding CPU or memory to a virtual machine. It often requires a restart and has an upper limit.
- **Horizontal scaling** (scaling out or in) adds or removes instances, for example running four web servers instead of two. It suits stateless web applications and has fewer limits.

**Elasticity** is scaling that happens automatically in response to demand. A library's catalog can scale out when a popular book announcement drives traffic and scale back in overnight, without anyone acting. **Autoscale** rules in Azure implement elasticity.

## Reliability and predictability

**Reliability** is the ability of a system to recover from failures and continue to function. The cloud's decentralized design, with resources in many regions and zones, means that if one region has a disaster, workloads can fail over to another.

**Predictability** has two parts:

- **Performance predictability** means you can count on the resources needed for a good user experience, using autoscaling, load balancing, and high availability.
- **Cost predictability** means you can forecast spending. Tools such as the pricing calculator, the TCO calculator, Cost Management, and budgets help you track and predict costs.

The **Microsoft Azure Well-Architected Framework** gives guidance on reliability, security, cost optimization, operational excellence, and performance efficiency.

## Security and governance

Cloud platforms help organizations meet security and compliance requirements:

- **Governance:** templates, **Azure Policy**, and resource locks keep deployments consistent with corporate standards and regulations. Audit features flag noncompliant resources.
- **Security:** IaaS gives maximum control over security configuration; PaaS and SaaS hand patching and maintenance to the provider. Microsoft provides built-in protections such as DDoS protection for the platform and services like **Microsoft Defender for Cloud**.

The choice of service model affects how much security work you do yourself.

## Manageability

Manageability has two meanings:

- **Management of the cloud:** automatically scaling resources, deploying from preconfigured templates, monitoring health and replacing failed resources, and receiving alerts based on configured metrics.
- **Management in the cloud:** the ways you can manage resources, through the web **portal**, a **command-line interface** (Azure CLI or PowerShell), **APIs**, and **infrastructure as code**.

## How the benefits fit together

These benefits reinforce one another. High availability and reliability keep the catalog running through failures; elasticity keeps it fast during spikes without paying for idle servers the rest of the time; predictability lets the finance team plan budgets; governance keeps every new resource inside the organization's rules; and manageability means a small IT team can operate all of it through the portal, scripts, and templates. On the exam, read each scenario for the specific need it describes, such as surviving a data center failure, handling a sudden traffic peak, or forecasting a budget, and match it to the benefit that addresses that need.

## Real-world scenario

The library's online catalog runs on two app instances across availability zones, giving a higher SLA than one instance. An autoscale rule adds instances when CPU exceeds 70 percent and removes them when it drops below 30 percent. When a citywide reading challenge launches, traffic triples for a week; the catalog scales out automatically and stays responsive. Budgets alert the IT manager at 80 percent of the monthly forecast, and Azure Policy prevents anyone from deploying resources outside approved regions.

## Common misconceptions

- *"Scalability and elasticity are the same."* Elasticity is automatic scaling in response to demand.
- *"An SLA guarantees no downtime."* It commits to a percentage and provides credits if missed.
- *"Scaling up and scaling out are the same."* Up changes size; out changes the number of instances.

## Key takeaways

- High availability keeps services accessible; SLAs state the uptime commitment.
- Vertical scaling resizes resources; horizontal scaling changes the number of instances.
- Elasticity is automatic scaling with demand.
- Reliability recovers from failures; predictability covers performance and cost.
- Security, governance, and manageability tools help keep cloud deployments controlled and consistent.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
- [Microsoft Learn: Describe the benefits of using cloud services](https://learn.microsoft.com/en-us/training/modules/describe-benefits-use-cloud-services/), accessed December 9, 2026.
- [Azure reliability documentation](https://learn.microsoft.com/en-us/azure/reliability/overview), accessed December 9, 2026.
