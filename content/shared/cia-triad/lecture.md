## Learning objectives

By the end of this lesson, you should be able to explain confidentiality, integrity, and availability in your own words, identify which property a particular failure threatens, and choose one control that addresses that failure. You will also practice recognizing when an incident affects more than one property.

## A library account on a busy afternoon

Imagine a patron at the library desk who needs to borrow a laptop for an online appointment. The librarian looks up the person's account. The account should be visible only to people authorized to see it. It should accurately show which devices the person already has. And the librarian should be able to retrieve the record while the desk is open. These are three different promises about the same record.

Information security calls these promises **confidentiality**, **integrity**, and **availability**. Together they make up the CIA triad. You can apply the triad to a single file, an entire service, or the paper records kept in a locked office. The triad helps you explain what could go wrong and what a control is supposed to protect.

![A triangle places confidentiality, integrity, and availability at its three corners. A library account record sits in the center. Each goal applies to the same record.](/graphics/cia-triad.svg)

## Confidentiality means keeping information within its authorized audience

A library may let a borrower see their own address and let selected staff see that address for account administration. It may also allow a reporting service to count borrowers by neighborhood while preventing that service from reading individual names. Confidentiality depends on the information, the audience, and the permitted action. A person can be allowed to read one field and denied access to another field in the same record.

Enforce confidentiality through access decisions and through controls that protect copies in transit or at rest. Authorization in the library application can prevent staff from opening records their role does not permit. Encryption can protect an exported file if a storage device is lost, provided the key stays protected. Once the application decrypts the file for someone with access, encryption has served its purpose. Further controls govern what that person can do with the readable information.

A common mistake is to limit the discussion to deliberate data theft. Sending a patron list to an unintended email recipient is a confidentiality failure even if all copies remain accurate and the account system stays online. Conversely, a public library opening-hours page is designed to be read by everyone. Its publishing process still needs integrity and availability protections.

Privacy asks additional questions about personal information, such as whether the organization should collect it at all, how long it should keep it, and why it uses it. A tightly restricted database can protect confidentiality while still collecting more personal details than its purpose requires.

## Integrity means protecting information against improper change or destruction

Imagine the laptop was returned yesterday, but a faulty update removed the return date. The application remains responsive and no record leaves the library. Yet the librarian now sees a misleading account and may deny the borrower a laptop. Integrity depends on records staying accurate enough to support the decisions made with them.

Controls can prevent undesirable changes or detect them when they happen. Validation can reject an impossible return date. Restricted write permissions can limit who may edit a record. An approval workflow can require a second reviewer before a large inventory adjustment. Audit records can establish when a change happened and who or what initiated it, as long as the audit records themselves are protected.

A cryptographic hash is a compact fingerprint of data. Suppose a publisher posts the expected hash of a software download on a trusted page. You can compute the hash of the file you received and compare it with the published value. A mismatch is evidence the bytes differ. A match offers assurance only if you have a trustworthy reference and an appropriate hash algorithm. An attacker able to replace both the file and the displayed hash can provide a matching pair. A digital signature can bind integrity verification to a signer when the verifier trusts the signing key.

Integrity permits legitimate changes. The librarian is supposed to record a device return. The application should preserve that authorized change and protect the record from a later erroneous overwrite. Keeping reliable version history can make it possible to investigate a discrepancy and restore specific records.

## Availability means making information and services usable when needed

If the account server stops responding during the patron's appointment window, the service has failed even if the data is confidential and accurate. Availability concerns timely access for authorized users. A useful target specifies what must be accessible, when, and at what level of performance. A public catalog can tolerate a short planned maintenance window more readily than an emergency dispatch system.

Redundancy can keep a service operating when a component fails. Two application instances, for example, can distribute traffic while both are healthy and let one continue serving when the other is shut down. A separate backup helps recover a usable state when current records are damaged. The controls solve different problems. A second live copy may quickly replicate a bad edit, and a backup in a storage vault cannot answer a patron query until the data is restored.

Test recovery using a representative backup. Confirm that staff can obtain the keys and permissions needed for restoration, verify that the records are usable, and measure the time to get the service running again. A backup report showing success establishes that the backup job ran. A recovery exercise tests whether the result can support the business process.

## Diagnose the property at risk

| Observation | First property to investigate | Why |
| --- | --- | --- |
| A borrower can read another borrower's address | Confidentiality | The viewer lacks permission to read the information |
| A synchronization job silently drops device returns | Integrity | The records no longer reflect the events that occurred |
| The checkout page times out during opening hours | Availability | Staff cannot use the service when they need it |

The table starts with observed effects. A slow or unavailable service does not by itself explain why the service failed. An incident record should separate the symptom from its possible causes. This helps the response team choose the right logs, contact the right people, and avoid making claims about exposure before gathering evidence.

```mermaid
flowchart LR
  accTitle: Diagnosing a security effect
  accDescr: Start with what happened. If someone gained unauthorized access to information, investigate confidentiality. If a trusted record changed improperly, investigate integrity. If authorized people lost timely access, investigate availability. Check every branch that fits the evidence.
  E["What happened?"] --> C["Unauthorized disclosure"]
  E --> I["Improper change"]
  E --> A["Loss of timely access"]
  C --> CC["Confidentiality"]
  I --> II["Integrity"]
  A --> AA["Availability"]
```

## Work through a multi-property incident

The library's checkout vendor reports a compromised support account. Staff confirm that someone exported patron records and changed several laptop return dates. The library disables online checkout for two hours while it checks which transactions are reliable. Identify each supported security effect before assigning an overall label to the incident.

The export compromises confidentiality because an unauthorized actor obtained patron data. The modified return dates compromise integrity because staff cannot trust the affected records. The outage affects availability because authorized staff temporarily cannot check out laptops through the normal service. The outage can be the consequence of a deliberate defensive decision, and it still has a business impact that the library should record and manage.

Different actions address each effect. Remove the compromised access and determine which data was exported. Compare changed transactions with reliable audit evidence before correcting them. Arrange an approved temporary checkout process with a reconciliation step so new transactions can safely reenter the system when service returns. Simply restoring the latest backup cannot reverse an export, and restoring an older backup without reconciliation can discard legitimate transactions.

## Choose controls in context

A single control can serve multiple goals or create operational friction. Strong authentication helps protect confidentiality and integrity by reducing unauthorized access to reading and editing features. Requiring an extra authentication factor can also complicate availability if staff lose the device and there is no recovery option. A supervised recovery process can restore access without discarding the identity check. The right balance depends on who uses the service and what risks the organization accepts.

In exam scenarios, look for the outcome the question emphasizes. If the question asks why signed updates are verified before installation, focus on detecting unauthorized changes and establishing origin. If it asks what keeps checkout working during server maintenance, focus on continued access. If it asks what protects the contents of a stolen encrypted backup, confidentiality is the immediate goal. The same case may affect several properties, so read the specific question carefully.

## Key takeaways

Ask who may see the data, what makes the data trustworthy, and when the people who depend on it need access. Use those questions to identify the property at risk, then pick a control that addresses the observed problem. When several properties are affected, name each effect and support it with evidence.

## References

- [ISC2 Certified in Cybersecurity exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST FIPS 199, Standards for Security Categorization](https://csrc.nist.gov/pubs/fips/199/final), accessed December 9, 2026.
