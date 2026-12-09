## Learning objectives

By the end of this lesson you should be able to:

- Describe Purview data classification: sensitive information types and trainable classifiers.
- Describe the benefits of Content explorer and Activity explorer.
- Describe sensitivity labels and label policies.
- Describe data loss prevention (DLP) policies and where they apply.

## Know your data, protect your data, prevent data loss

Microsoft Purview Information Protection helps organizations discover, classify, and protect sensitive information wherever it lives or travels. A useful way to think about it is a three-step journey:

- **Know your data:** understand what sensitive data you have and where it is.
- **Protect your data:** apply flexible protection, such as encryption and access restrictions, that travels with the data.
- **Prevent data loss:** detect and prevent risky or inappropriate sharing.

![A diagram shows the information protection journey from left to right. Know your data: sensitive information types such as credit card numbers and passport numbers, exact data match, and trainable classifiers identify content, with the data classification dashboard, Content explorer showing where labeled and sensitive items are, and Activity explorer showing what users did with them. Protect your data: sensitivity labels such as Public, General, Confidential, and Highly Confidential are applied manually or automatically and can add encryption, watermarks, and headers; label policies publish labels to users. Prevent data loss: a DLP policy detects a document containing patron card numbers being shared externally from SharePoint, Teams, email, or an endpoint, and blocks it with a policy tip.](/graphics/sc/purview-information-protection.svg)

## Data classification

To protect data, you first need to identify it. Purview offers several classification methods:

- **Sensitive information types (SITs):** pattern-based classifiers that detect data such as credit card numbers, bank account numbers, passport numbers, and national ID numbers. They use regular expressions, keywords, checksums, and confidence levels. Microsoft provides hundreds of built-in SITs, and you can create custom ones.
- **Exact data match (EDM):** SITs that match exact values from a database you upload, such as a list of actual patron IDs, reducing false positives.
- **Trainable classifiers:** machine-learning models that recognize content by its nature rather than a pattern, such as resumes, contracts, source code, or harassment. You can use pre-trained classifiers or train custom ones with examples.

## Content explorer and Activity explorer

The **data classification** overview in the Purview portal shows how much sensitive data exists and how it's labeled. Two explorers give deeper insight:

- **Content explorer** shows a current snapshot of the items that have a sensitive information type or a sensitivity or retention label, and where they are, such as in SharePoint, OneDrive, or Exchange. Authorized users can drill down to view the content itself. Because this access is sensitive, it is restricted to special roles (Content Explorer List Viewer and Content Explorer Content Viewer).
- **Activity explorer** shows a history of **what's being done** with labeled content: labels applied, changed, or removed, files read, copied to USB, printed, or uploaded to the cloud. It helps verify whether policies work and spot risky behavior. Data is available for about 30 days, and you can filter by activity, location, user, and label.

## Sensitivity labels

**Sensitivity labels** let organizations classify and protect content in a way that is **persistent**: the label travels with the file or email wherever it goes. Labels are customizable, such as Public, General, Confidential, and Highly Confidential, with sublabels. A label is stored in the document's metadata in clear text so other apps can read it.

Labels can:

- **Encrypt** emails and documents so only authorized people can open them.
- **Mark content** with watermarks, headers, or footers.
- **Protect content in containers** such as Microsoft Teams, Microsoft 365 groups, and SharePoint sites, controlling privacy, external sharing, and access from unmanaged devices.
- **Extend to other apps and services**, including Power BI and Microsoft Fabric and third-party apps.
- **Classify** content without any protection, simply indicating its sensitivity.

Labels can be applied **manually** by users, recommended, or applied **automatically** based on SITs or trainable classifiers (auto-labeling).

**Label policies** publish labels to users and groups so they appear in their Office apps. Policies can set a **default label**, **require users to justify** removing or downgrading a label, require users to apply a label (mandatory labeling), and provide a help link.

## Data loss prevention (DLP)

**Data loss prevention** protects sensitive information from being shared inappropriately, whether by accident or on purpose. A **DLP policy** contains:

- **Locations** to protect: Exchange email, SharePoint sites, OneDrive accounts, Teams chat and channel messages, **devices (Endpoint DLP)** on Windows and macOS, on-premises repositories, Power BI, and third-party cloud apps through Defender for Cloud Apps.
- **Conditions** to match: content containing specific SITs, sensitivity labels, or trainable classifier matches, and context such as sharing externally.
- **Actions** to take: show a **policy tip** to warn users, block access or sharing, block with override (with a business justification), encrypt, or restrict actions such as copying to USB or printing on endpoints.

DLP policies can run in **simulation mode** first to see their impact. Alerts and reports help administrators review incidents.

## Real-world scenario

A library wants to protect patron payment data. It uses the built-in credit card SIT and an exact data match of patron IDs. Content explorer reveals 1,200 files containing card numbers scattered in OneDrive. The library publishes labels (General, Confidential, Highly Confidential) with a default of General, and an auto-labeling policy applies Highly Confidential with encryption to files containing card numbers. A DLP policy blocks sharing these files outside the organization and shows a policy tip. Activity explorer later shows one user downgrading labels repeatedly, prompting a conversation.

## Common misconceptions

- *"Sensitivity labels only add a visual marking."* They can also encrypt and control container access.
- *"DLP only protects email."* It covers SharePoint, OneDrive, Teams, endpoints, and more.
- *"Content explorer and Activity explorer show the same thing."* One shows where sensitive content is; the other shows what was done with it.

## Key takeaways

- Classify data with sensitive information types, exact data match, and trainable classifiers.
- Content explorer shows where sensitive and labeled content is; Activity explorer shows what users did with it.
- Sensitivity labels persistently classify and can encrypt, mark, and protect containers.
- Label policies publish labels with defaults, justification, and mandatory labeling.
- DLP policies detect sensitive content across locations and warn, block, or restrict sharing.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Learn about sensitivity labels](https://learn.microsoft.com/en-us/purview/sensitivity-labels), accessed December 9, 2026.
- [Learn about data loss prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp), accessed December 9, 2026.
