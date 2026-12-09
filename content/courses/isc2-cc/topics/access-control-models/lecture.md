## Learning objectives

By the end of this lesson you should be able to:

- Explain subjects, objects, and access rules.
- Apply least privilege, need to know, and separation of duties.
- Compare discretionary (DAC), mandatory (MAC), role-based (RBAC), and attribute-based (ABAC) access control.
- Describe privileged access management and just-in-time elevation.

## Reason about an access request

An access rule relates a **subject** (a user, device, or process) to an **action** (read, write, delete, approve) on an **object** or resource under some **conditions**. A patron account may read its own checkout history, and an inventory worker may update device condition. Logical access controls are the technical mechanisms, such as permissions, groups, and policies, that enforce these rules in software.

## Least privilege and need to know

**Least privilege** grants the privileges needed for the specific responsibilities, and no more. If a user needs administrative access briefly, require approval and time-limit the elevation when possible. Confirm that the system removes it afterward. **Need to know** applies the same idea to information: even someone with the right clearance or role should see only the data their task requires.

Least privilege limits the damage from mistakes, malware running under a user's account, and stolen credentials. It is easier to apply when permissions are grouped into well-designed roles rather than granted one by one.

## Compare access models

![A diagram compares four access control models. Discretionary access control: a file owner grants a colleague read access. Mandatory access control: a system compares a document label, such as confidential, with the user's clearance, and the user cannot override it. Role-based access control: users are assigned to roles like circulation clerk or inventory worker, and permissions attach to roles. Attribute-based access control: a policy engine evaluates attributes of the user, resource, action, and context, such as branch, sensitivity, and device compliance, to allow or deny.](/graphics/cc/access-control-models.svg)

- **Discretionary access control (DAC):** an authorized resource owner can make sharing decisions within the system's rules. A file owner granting a colleague read access is a common example. DAC is flexible but can lead to over-sharing.
- **Mandatory access control (MAC):** enforces centrally assigned security policy, often using sensitivity **labels** on objects and **clearances** for subjects. A user generally cannot override the mandatory rule by sharing an object. MAC is common in military and government systems.
- **Role-based access control (RBAC):** associates permissions with job roles and users with those roles. It scales well and simplifies reviews.
- **Attribute-based access control (ABAC):** evaluates attributes about subjects, resources, actions, or context, such as branch, sensitivity level, time of day, and device compliance. ABAC supports fine-grained, dynamic decisions.

Whichever model is used, permissions should be granted to groups or roles rather than to individuals wherever possible, because group-based access is easier to review and to remove when people change jobs.

Some texts also describe **rule-based access control**, where system-wide rules apply to everyone, such as a firewall rule that blocks a port regardless of who is asking.

Real services can layer models. A role might make a staff member eligible to update inventory while attribute rules restrict updates to devices in their branch. Read the scenario for the basis of the decision rather than assuming a system must fit one pure model.

## Divide actions that should not belong to one person

**Separation of duties** requires distinct people or identities to carry out sensitive steps. A technician proposes an equipment disposal and a supervisor approves it. Both may have least-privilege roles, and the separation prevents either role from completing the whole operation alone. It reduces both fraud and serious errors.

Related controls include **two-person integrity** (two people must act together, such as for opening a vault), **job rotation** (moving staff between duties so irregularities surface), and **mandatory vacations** (someone else performs the duties while the person is away).

An AI bot that drafts changes should have access to create proposals. Route deployment to a distinct identity or workflow with its own approval and audit trail.

## Privileged access management

**Privileged accounts**, such as domain administrators and database owners, can change security settings and read everything. **Privileged access management (PAM)** tools store privileged credentials in a vault, grant **just-in-time** elevation for a limited period after approval, record privileged sessions, and rotate passwords after use. Administrators use separate admin accounts from their everyday accounts.

## Real-world scenario

The library's finance system lets the same clerk create a new supplier and approve payments to it. An auditor flags this as a separation-of-duties gap: one person could create a fake supplier and pay it. The fix creates two roles, "Supplier maintenance" and "Payment approver," assigns them to different staff, and adds an ABAC rule that blocks approval of payments to suppliers created in the last seven days without a second review.

## Common misconceptions

- *"Least privilege means as few users as possible."* It means each user has only the permissions they need.
- *"RBAC and ABAC are competitors."* Many systems combine roles with attribute conditions.
- *"In MAC the owner can share as they like."* Under MAC, central policy decides; owners cannot override labels.

## Key takeaways

- Access rules relate subjects, actions, objects, and conditions.
- Least privilege and need to know limit access to what each task requires.
- DAC lets owners share; MAC enforces labels and clearances; RBAC uses roles; ABAC uses attributes.
- Separation of duties, two-person integrity, job rotation, and mandatory vacations reduce fraud and error.
- PAM vaults privileged credentials, grants just-in-time elevation, and records sessions.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-162, Guide to Attribute Based Access Control](https://csrc.nist.gov/pubs/sp/800/162/upd2/final), accessed December 9, 2026.
- [NIST Role-Based Access Control project](https://csrc.nist.gov/projects/role-based-access-control), accessed December 9, 2026.
