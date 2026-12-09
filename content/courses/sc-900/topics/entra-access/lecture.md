## Learning objectives

By the end of this lesson you should be able to:

- Describe how Microsoft Entra Conditional Access uses signals, decisions, and enforcement.
- Identify common Conditional Access signals, grant controls, and session controls.
- Describe Microsoft Entra built-in and custom roles.
- Distinguish Microsoft Entra roles from Azure roles, and apply least privilege.

## Conditional Access: the Zero Trust policy engine

**Microsoft Entra Conditional Access** is the tool Entra ID uses to bring signals together, make decisions, and enforce organizational policies. It sits at the heart of Microsoft's Zero Trust approach. Conditional Access policies are **if-then statements**: **if** a user wants to access a resource under certain conditions, **then** they must complete an action. Policies are evaluated **after** the first factor of authentication is complete. Conditional Access requires Microsoft Entra ID P1 (P2 for risk-based conditions).

![A diagram of Conditional Access as a three-stage flow. On the left, signals: user or group membership, named locations and IP ranges, device platform and compliance, client application, sign-in risk and user risk from ID Protection, and real-time risk. In the middle, the Conditional Access policy engine evaluates if-then rules. On the right, decisions: block access; grant access with requirements such as MFA, a compliant device, a hybrid joined device, an approved client app, or a password change; and session controls such as limited access in apps or sign-in frequency. Below, a separate panel shows Microsoft Entra roles such as Global Administrator, User Administrator, and Helpdesk Administrator, compared with Azure roles such as Owner, Contributor, and Reader that apply to Azure resources.](/graphics/sc/entra-access.svg)

## Signals

Conditional Access can use these signals (conditions):

- **User or group membership:** target policies at specific users, groups, or directory roles, such as all administrators.
- **Named locations:** IP address ranges or countries, for example trusted office networks.
- **Device:** platform (iOS, Android, Windows) and state, such as whether it is compliant or hybrid joined.
- **Application:** which cloud app or action is being accessed, such as the Azure portal or Exchange Online.
- **Real-time and calculated risk:** with Microsoft Entra ID Protection, the **sign-in risk** and **user risk** levels.
- **Client app:** browser, mobile and desktop apps, or legacy clients.

## Decisions and enforcement

Based on the signals, a policy decides:

- **Block access:** the most restrictive decision.
- **Grant access**, optionally requiring one or more controls:
  - Require multifactor authentication.
  - Require an authentication strength, such as phishing-resistant MFA.
  - Require the device to be marked as compliant (by Intune).
  - Require a hybrid Microsoft Entra joined device.
  - Require an approved client app or an app protection policy.
  - Require a password change (for risky users).
  - Require terms of use to be accepted.

**Session controls** limit the experience within an app, for example using **app-enforced restrictions** (limited access in SharePoint), **Conditional Access App Control** with Defender for Cloud Apps to monitor or block downloads in real time, or **sign-in frequency** to make users re-authenticate after a period.

Common policies include requiring MFA for all administrators, requiring MFA for Azure management, blocking legacy authentication, requiring compliant devices for sensitive apps, and requiring MFA or blocking when sign-in risk is high. Policies can first be run in **report-only mode** to see their impact before enforcement.

## Microsoft Entra roles and RBAC

Role-based access control (RBAC) grants permissions through roles rather than to individuals. Entra ID has its own roles that control access to **Entra ID resources** such as users, groups, and applications, and to other Microsoft services.

Built-in **Microsoft Entra roles** include:

- **Global Administrator:** access to all administrative features in Entra ID and services that use Entra identities. Microsoft recommends fewer than five Global Administrators.
- **User Administrator:** create and manage users and groups, and reset passwords for limited admins.
- **Helpdesk Administrator:** reset passwords for non-administrators, and manage service requests.
- **Billing Administrator:** make purchases, manage subscriptions, and manage support tickets.
- **Global Reader:** read everything a Global Administrator can, without changing anything.

You can also create **custom roles** (with Entra ID P1 or P2) by choosing specific permissions from a preset list, then assign them at the tenant level or to specific scopes, such as a single application or an **administrative unit** (a subset of users or devices, such as one branch).

## Entra roles versus Azure roles

There are two RBAC systems:

- **Microsoft Entra roles** control access to Entra resources: users, groups, apps, and directory settings.
- **Azure roles** (Azure RBAC), such as Owner, Contributor, Reader, and User Access Administrator, control access to **Azure resources** like VMs and storage, at management group, subscription, resource group, or resource scope.

By default, they are separate: a Global Administrator does not automatically have access to Azure resources, although they can elevate themselves to manage Azure access if needed.

## Least privilege

Apply **least privilege**: give each person the lowest-privileged role that lets them do their job. A help desk worker who only resets passwords should be a Helpdesk Administrator, not a Global Administrator. Combine roles with Privileged Identity Management (covered in the next lesson) so powerful roles are activated only when needed.

## Real-world scenario

A library creates Conditional Access policies: all administrators must use phishing-resistant MFA; anyone opening the HR app must use a compliant device; sign-ins from countries where the library has no staff are blocked; and high sign-in risk requires MFA. It tests them in report-only mode for a week before enforcing. Branch IT coordinators get the User Administrator role scoped to an administrative unit for their branch, so they can manage only their own staff. Only two people hold Global Administrator.

## Common misconceptions

- *"Conditional Access runs before the user enters anything."* It is evaluated after first-factor authentication.
- *"Global Administrators automatically manage all Azure resources."* Entra roles and Azure roles are separate by default.
- *"Everyone in IT should be a Global Administrator."* Least privilege means using narrower roles.

## Key takeaways

- Conditional Access combines signals, makes if-then decisions, and enforces block, grant with controls, or session controls.
- Signals include user, location, device, app, client, and risk.
- Grant controls include MFA, authentication strength, compliant or hybrid joined devices, and password change.
- Entra roles manage directory resources; built-in and custom roles can be scoped, including to administrative units.
- Entra roles and Azure roles are separate RBAC systems; apply least privilege in both.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [What is Conditional Access?](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview), accessed December 9, 2026.
- [Overview of role-based access control in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/custom-overview), accessed December 9, 2026.
