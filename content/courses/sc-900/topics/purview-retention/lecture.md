## Learning objectives

By the end of this lesson you should be able to:

- Explain why organizations need retention: keeping what they must and deleting what they should.
- Describe retention policies and retention labels and how they differ.
- Describe retention label policies and auto-apply policies.
- Describe records management, including records, regulatory records, and disposition review.

## Why retention matters

Organizations face two opposite pressures. Laws and regulations require them to **keep** certain information for a set period, such as financial records for seven years. At the same time, keeping data **longer than needed** increases legal risk, storage costs, and the impact of a breach, and privacy laws often require deleting personal data when it's no longer needed.

**Microsoft Purview Data Lifecycle Management** and **Records Management** help organizations do both: retain content they need to keep and delete content they don't, across Exchange, SharePoint, OneDrive, Teams, and more.

![A diagram shows retention over time. A timeline starts when content is created or last modified. During the retention period, such as seven years, content can be edited but a preserved copy is kept if it is deleted; for a record, editing and deletion are restricted. At the end of the period, the action is to delete automatically, do nothing, or start a disposition review where a reviewer approves deletion. Below, retention policies are shown applying broadly to whole locations like all mailboxes or SharePoint sites, while retention labels apply to individual items such as a single contract. A third panel shows records management: declaring an item a record or regulatory record, file plan, event-based retention starting when an employee leaves, and proof of disposition.](/graphics/sc/purview-retention.svg)

## Retention settings

Retention settings answer two questions:

- **Retain:** keep content for a period, so it can't be permanently deleted before the period ends. If a user deletes it, a copy is preserved in a secure location (such as the Preservation Hold library in SharePoint or Recoverable Items in Exchange).
- **Delete:** permanently delete content after a period.

You can use **retain-only**, **delete-only**, or **retain and then delete**, for example keep for seven years then delete. The retention period can start when content was **created**, **last modified**, **labeled**, or when an **event** occurs (event-based retention, such as an employee leaving or a contract ending).

## Retention policies

**Retention policies** apply retention settings at the **container level**: to whole locations such as all Exchange mailboxes, specific SharePoint sites, OneDrive accounts, Teams chats and channel messages, Viva Engage, and Microsoft 365 groups. Content inherits the settings from its container. Retention policies are good for **broad**, uniform requirements, such as "keep all email for three years." They can be **static** (fixed locations) or **adaptive** (scopes based on attributes such as department, updated automatically).

## Retention labels

**Retention labels** apply retention settings at the **item level**: to individual documents or emails. They are useful when different items in the same location need different retention, such as contracts that must be kept ten years in a site where other files are kept two years. Only **one retention label** can be applied to an item at a time.

Retention labels can:

- Be applied **manually** by users, published to them through a **retention label policy**.
- Be **auto-applied** through an **auto-apply label policy**, based on sensitive information types, keywords, trainable classifiers, or cloud attachments.
- Be applied by **default** to a SharePoint library, folder, or document set.
- Start the retention period from an **event**.
- **Mark items as records** or regulatory records.
- Trigger a **disposition review** at the end of the period.

| Feature | Retention policy | Retention label |
| --- | --- | --- |
| Scope | Whole locations (containers) | Individual items |
| Applied by | Administrator to locations | Users, defaults, or auto-apply |
| Mark as record | No | Yes |
| Disposition review | No | Yes |
| Travels with item within tenant | No | Yes |

When multiple retention settings apply, Purview uses the **principles of retention**: retention wins over deletion, the longest retention period wins, explicit (label) inclusion wins over implicit, and the shortest deletion period wins.

## Records management

**Records management** in Microsoft Purview helps organizations manage legal obligations, demonstrate compliance, and dispose of items no longer needed. Capabilities include:

- **Declaring records:** a retention label can mark an item as a **record**, which restricts actions such as editing or deleting. A **regulatory record** has the strictest controls: the label can't be removed and settings can't be made less restrictive, even by administrators.
- **File plan:** a manager for creating and organizing retention labels with descriptive properties such as category, reference ID, and authority. You can import and export the file plan.
- **Event-based retention:** start retention when an event happens, such as an employee departure.
- **Disposition review:** at the end of the retention period, designated reviewers check items and approve permanent deletion, extend retention, or relabel. **Proof of disposition** records which items were deleted, which is important for audits.

## Real-world scenario

A library must keep financial records for seven years and wants staff chat deleted after two years. It creates a **retention policy** that deletes Teams chat messages two years after creation. For finance, it creates a retention label "Financial record – 7 years" that marks items as records, then deletes after a **disposition review** by the finance manager. An **auto-apply policy** applies this label to documents containing invoice terms in the finance site. When a staff member tries to delete a labeled invoice, Purview blocks it because it is a record.

## Common misconceptions

- *"Retention policies and labels are the same."* Policies apply to locations; labels apply to items.
- *"An item can have several retention labels."* Only one retention label at a time.
- *"Deletion settings override retention."* When they conflict, retention wins over deletion.

## Key takeaways

- Retention helps keep required content and delete what's no longer needed.
- Retention settings can retain, delete, or retain then delete, starting from creation, modification, labeling, or an event.
- Retention policies apply broadly to locations; retention labels apply to individual items.
- Retention label policies publish labels; auto-apply policies apply them automatically.
- Records management declares records and regulatory records, uses a file plan, and supports disposition review with proof.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Learn about retention policies and retention labels](https://learn.microsoft.com/en-us/purview/retention), accessed December 9, 2026.
- [Learn about records management](https://learn.microsoft.com/en-us/purview/records-management), accessed December 9, 2026.
