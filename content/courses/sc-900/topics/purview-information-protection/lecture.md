## Discover where sensitive information appears

Microsoft Purview classification can help identify information using supported sensitive information types or classifiers. An identifier pattern is a signal, and confidence depends on supporting evidence and configuration. Review false positives and false negatives before enforcing broad policy. In supported experiences, Content explorer provides a view of classified content and locations. Activity explorer provides a view of relevant user and labeling activities. Permissions to view items or activity can differ and should be scoped.

## Apply a label and publish it

Sensitivity labels express classification and may apply markings, encryption or other protection in supported contexts. A sensitivity label policy can publish labels to selected users and groups, configure defaults, or require labeling in supported cases. A label is a definition. A policy determines its availability and related behavior. Sensitive information within a file and a label applied to the file are separate signals that can work together.

## Reduce inappropriate movement

Data loss prevention (DLP) policies identify selected conditions, such as sensitive data being sent to an external recipient, and apply configured actions across supported locations. Actions can include notification, auditing, or restriction. Test policies in an appropriate mode before broad enforcement. Inspect matches so staff can understand what happened and how to share legitimate information through approved channels.

A library uses a sensitivity label for patron exports, restricts external sharing through an applicable DLP rule, and looks at Activity explorer to assess how often staff encounter the rule. Content explorer can help find classified files already in supported locations. Focus on where information is present, what protection follows it, and what happens when it moves.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Sensitivity labels in Microsoft Purview](https://learn.microsoft.com/en-us/purview/sensitivity-labels), accessed December 9, 2026.
