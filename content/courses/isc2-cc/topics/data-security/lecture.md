## Learning objectives

By the end of this lesson you should be able to:

- Describe the data lifecycle and how classification, labeling, retention, and sanitization apply.
- Compare symmetric encryption, asymmetric cryptography, and hashing, and choose the right one for a goal.
- Explain data states (at rest, in transit, in use) and how each is protected.
- Recognize the purpose of post-quantum cryptography migration.

## The data lifecycle

Data passes through stages: **create, store, use, share, archive, and destroy**. Security requirements apply at every stage, and they depend on how sensitive the data is. A patron's borrowing history needs more protection at each stage than a public event poster.

![A diagram shows the data lifecycle as a loop: create, store, use, share, archive, destroy. Under it, three cryptographic tools are compared. Symmetric encryption uses one shared key to lock and unlock, and is fast for bulk data. Asymmetric cryptography uses a public key to encrypt or verify and a private key to decrypt or sign. Hashing turns any input into a fixed-size digest one way only, for integrity checks.](/graphics/cc/data-security.svg)

## Decide how information may be handled

**Classification** assigns a sensitivity level and handling requirements. Typical levels are public, internal, confidential, and restricted, though each organization defines its own. The **data owner** decides the classification. **Labeling** records or displays that decision so staff and tools can apply those requirements. A patron export may be classified as restricted and labeled with a marking that triggers recipient checks.

**Masking** hides selected values in otherwise useful records, such as showing only the last digits of an identifier. **Tokenization** replaces a value with a token that maps back to it only in a protected system. Treat masked data as potentially sensitive if related information can still identify people.

**Retention** policies define how long records are kept, based on legal, contractual, and business needs. A **legal hold** suspends deletion when records may be needed for litigation or investigation. Keeping data longer than needed increases the impact of a breach.

**Sanitization** makes stored data infeasible to recover at the required assurance level. Deleting a file or removing a directory entry may leave underlying data recoverable. NIST SP 800-88 describes three levels: **clear** (overwrite for reuse within the organization), **purge** (techniques such as cryptographic erase that resist laboratory recovery), and **destroy** (shredding, disintegration, or incineration). Choose an approved method appropriate to the media and its sensitivity. Record who performed the work and verify the result before reuse or disposal. Apply retention and legal-hold rules first.

## Protect data in every state

- **At rest**, stored on disks, databases, and backups: full-disk encryption, database encryption, access controls.
- **In transit**, moving across networks: TLS, VPNs, secure file transfer.
- **In use**, being processed in memory: access controls, secure enclaves, and limiting what is loaded.

## Choose a cryptographic tool for the goal

**Symmetric encryption**, such as AES, uses shared secret key material and is fast, so it is common for bulk data. Its challenge is distributing the key safely.

**Asymmetric cryptography**, such as RSA or elliptic-curve algorithms, uses a **public key** that can be shared and a **private key** that must be kept secret. It helps establish shared keys or verify **digital signatures** without distributing a signing secret. Data encrypted with someone's public key can only be decrypted with their private key; a signature made with a private key can be verified by anyone with the public key. Signatures provide integrity, authenticity, and **non-repudiation**. TLS combines both: asymmetric cryptography to agree a key, then symmetric encryption for the session.

A **hash**, such as SHA-256, produces a fixed-size digest suitable for integrity checking when the reference value is trustworthy. A hash is not reversible encryption, and a plain hash does not prove who made a file. Use approved password storage methods, such as salted, slow algorithms designed for passwords, that resist guessing rather than storing ordinary fast hashes directly.

| Goal | Tool |
| --- | --- |
| Keep a large file confidential | Symmetric encryption |
| Prove who signed a document | Digital signature (asymmetric) |
| Detect whether a download changed | Hash compared with a trusted value |
| Store passwords | Salted, slow password hashing |

**Key management**, covering generation, storage, rotation, and destruction of keys, is often harder than the encryption itself. Anyone who obtains the key obtains the data.

## Prepare for post-quantum cryptography

**Post-quantum cryptography** refers to algorithms designed to resist known attacks by sufficiently capable classical and quantum computers. NIST has standardized the first post-quantum algorithms. Organizations inventory keys, certificates, and dependencies to plan migrations using approved products and standards. Preserve interoperability and avoid inventing cryptographic designs.

## Trace data across boundaries

An employee wants to paste a support transcript into a public AI service. First identify its classification, approved destinations, and contractual rules. Remove or mask sensitive details only when policy allows that treatment and residual identification risk is acceptable. Encryption in transit protects data along the connection. It does not prevent the endpoint service from receiving the submitted text.

## Common misconceptions

- *"Deleting a file erases it."* Underlying data often remains recoverable until sanitized.
- *"Hashing is encryption."* Hashes are one-way and cannot be decrypted.
- *"HTTPS means the site will protect my data."* TLS protects the connection, not what the receiver does with the data.

## Key takeaways

- Data moves through create, store, use, share, archive, and destroy; protection follows classification.
- The owner classifies; labels communicate handling; retention and legal holds govern deletion.
- Sanitize with clear, purge, or destroy according to media and sensitivity.
- Symmetric for bulk confidentiality; asymmetric for key exchange and signatures; hashes for integrity.
- Inventory cryptography now to prepare for post-quantum migration.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), accessed December 9, 2026.
- [NIST Post-Quantum Cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography), accessed December 9, 2026.
