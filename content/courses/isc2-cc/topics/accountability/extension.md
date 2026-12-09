## ISC2 CC focus: accounting and accountability

The ISC2 outline groups authentication, authorization and accounting as **AAA**. Accounting answers a third question: what did the identity or session actually do? A sign-in event can record the account identifier, time, service, and outcome. An activity event can record the action, the target record, the result, and an identifier that ties it to the same session. It is possible to deny a request and still record that an attempt occurred.

Suppose an inventory quantity was changed at 3:18 p.m. The account log shows that a supervisor signed in shortly before the change. That establishes a potential connection, but the sign-in event alone does not show which request changed the data. A protected activity log with a matching session identifier gives the investigator better evidence. Synchronized time, individually assigned identities, and restricted access to audit records improve reliability. Shared staff logins weaken accountability because multiple people can make requests under the same account.

Accounting is separate from authorization even when the same system handles both. Denying a change prevents that attempt from succeeding. Recording the denial allows staff to investigate a pattern of attempts later. Some systems create logs only for specific event types or outcomes. During a review, verify what is recorded, where it is retained, and who can change or remove it. Keep passwords and reusable authentication secrets out of audit records.

## Non-repudiation and its limits

Non-repudiation aims to provide evidence that makes it difficult for a party to credibly deny a relevant action, such as approving a recorded document. A digital signature can help tie a particular version of a document to the signing key used. The evidence is strongest when the signer uniquely controls that key, the verifier can establish who the key belongs to, and the organization preserves the signed record and relevant timing evidence.

A log entry stating that an account saved an approval provides audit evidence. It may not prove which person was at the keyboard, particularly if credentials were shared or stolen. Likewise, a valid signature proves what the key signed under the verification assumptions. Reviewers may still need evidence about enrollment, delegation, or a reported key compromise. Keep conclusions proportional to what the evidence supports.

## Apply the distinction

A library manager claims never to have approved the disposal of a batch of devices. Check whether the workflow used individually assigned identities, whether the manager’s session was authenticated at approval time, whether the manager had the required approval permission, and whether a protected record ties the approval to the precise disposal list. These checks separately assess authentication, authorization, accounting and the quality of evidence supporting non-repudiation.

## References

- [ISC2 Certified in Cybersecurity exam outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), accessed December 9, 2026.
