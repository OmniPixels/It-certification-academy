## Decide what improvement matters

A library catalog experiences quiet mornings and busy afternoons. Scalability means the design can handle increased work by adding resources. Vertical scaling makes a resource larger, such as increasing memory on a virtual machine. Horizontal scaling adds instances. Elasticity adjusts capacity as demand changes. Design the application to work across instances and verify that its database and downstream services keep up. Adding web servers alone may leave a database bottleneck.

## Compare availability, reliability and predictability

High availability is continued access despite expected component failures. Multiple healthy instances across suitable fault boundaries can reduce the impact of a failure. Reliability concerns whether the service performs consistently and recovers as designed over time. Test repairs and restoration as well as normal service. Predictability helps plan performance and costs using usage measurements, load testing, pricing tools and monitoring. An availability commitment for one Azure service does not directly establish end-to-end reliability of the complete application.

## Make security and management repeatable

Cloud governance lets teams set conditions on where and how workloads are created. Standard access rules, deployment policies, and audit records help support consistent operations across teams. Cloud security services can protect and monitor workloads. Their settings and responsibilities need to match the application. A provider capability only protects the resources to which it is correctly applied.

Manageability includes ways to administer resources and ways services can manage themselves. Operators can work through a portal, shell, templates or APIs. They can also configure alerts, autoscaling rules, and standardized updates where supported. Build a repeatable workflow, decide who owns each service and review failures. For the catalog example, verify the scale limit, the cost effect and the route to reverse a change before relying on automatic capacity.

## References

- [Official AZ-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), accessed December 9, 2026.
