## Decide how information may be handled

Classification assigns a sensitivity level and handling requirements. Labeling records or displays that decision so staff and tools can apply those requirements. A patron export may be classified as restricted and labeled with a marking that triggers recipient checks. Masking hides selected values in otherwise useful records, such as showing only the last digits of an identifier. Treat masked data as potentially sensitive if related information can still identify people.

Sanitization makes stored data infeasible to recover at the required assurance level. Deleting a file or removing a directory entry may leave underlying data recoverable. Choose an approved method appropriate to the media and its sensitivity. Record who performed the work and verify the result before reuse or disposal. Apply retention and legal-hold rules first.

## Choose a cryptographic tool for the goal

Symmetric encryption uses shared secret key material and is common for bulk data. Asymmetric cryptography uses public and private keys, helping establish shared keys or verify digital signatures without distributing a signing secret. A hash produces a fixed-size digest suitable for integrity checking when the reference value is trustworthy. A hash is not reversible encryption, and a plain hash does not prove who made a file. Use approved password storage methods that resist guessing rather than storing ordinary fast hashes directly.

Post-quantum cryptography refers to algorithms designed to resist known attacks by sufficiently capable classical and quantum computers. Organizations inventory keys, certificates and dependencies to plan migrations using approved products and standards. Preserve interoperability and avoid inventing cryptographic designs.

## Trace data across boundaries

An employee wants to paste a support transcript into a public AI service. First identify its classification, approved destinations, and contractual rules. Remove or mask sensitive details only when policy allows that treatment and residual identification risk is acceptable. Encryption in transit protects data along the connection. It does not prevent the endpoint service from receiving the submitted text.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), accessed December 9, 2026.
