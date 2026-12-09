## Reason about an access request

An access rule relates a subject to an action on a resource under some conditions. A patron account may read its own checkout history, and an inventory worker may update device condition. Grant the privileges needed for the specific responsibilities. If a user needs administrative access briefly, require approval and time-limit the elevation when possible. Confirm that the system removes it afterward.

## Compare access models

In discretionary access control (DAC), an authorized resource owner can make sharing decisions within the system’s rules. A file owner granting a colleague read access is a common example. Mandatory access control (MAC) enforces centrally assigned security policy, often using sensitivity labels and clearances. A user generally cannot override the mandatory rule by sharing an object. Role-based access control (RBAC) associates permissions with job roles and users with those roles. Attribute-based access control (ABAC) evaluates attributes about subjects, resources, actions, or context, such as branch, sensitivity level, and device compliance.

Real services can layer models. A role might make a staff member eligible to update inventory while attribute rules restrict updates to devices in their branch. Read the scenario for the basis of the decision rather than assuming a system must fit one pure model.

## Divide actions that should not belong to one person

Separation of duties requires distinct people or identities to carry out sensitive steps. A technician proposes an equipment disposal and a supervisor approves it. Both may have least-privilege roles, and the separation prevents either role from completing the whole operation alone. An AI bot that drafts changes should have access to create proposals. Route deployment to a distinct identity or workflow with its own approval and audit trail.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
