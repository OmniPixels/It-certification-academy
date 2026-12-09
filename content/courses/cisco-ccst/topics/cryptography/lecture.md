## Learning objectives

By the end of this lesson you should be able to:

- Compare symmetric and asymmetric encryption and explain why they are used together.
- Explain what a hash does and how it differs from encryption.
- Describe digital signatures, certificates, and public key infrastructure (PKI).
- Distinguish protecting data at rest, in transit, and in use.

## Why cryptography matters

Cryptography lets you protect information that travels over networks you do not control and sits on devices that might be lost. It protects confidentiality (only the right people can read data), integrity (changes are detected), and authenticity (you know who sent it). Technicians rarely write cryptographic code, but they constantly configure it: enabling disk encryption, installing certificates, choosing VPN settings, and troubleshooting browser warnings.

## Symmetric encryption

**Symmetric encryption** uses the same secret key to encrypt and decrypt. It is fast, so it is used for bulk data such as disk contents and network sessions. **AES** (Advanced Encryption Standard) with 128-bit or 256-bit keys is the modern standard. Older algorithms such as DES and 3DES are obsolete.

The hard part is **key distribution**. If two people must share the same secret, how do they exchange it safely over an untrusted network? Anyone who intercepts the key can read everything.

## Asymmetric encryption

**Asymmetric encryption** (public key cryptography) uses a mathematically linked **key pair**. The **public key** can be shared with anyone. The **private key** must be kept secret by its owner.

- Data encrypted with someone's public key can be decrypted only with their private key. This provides confidentiality.
- Data signed with someone's private key can be verified by anyone with their public key. This provides authenticity and integrity.

RSA and elliptic curve cryptography (ECC) are common asymmetric algorithms. Asymmetric operations are much slower than symmetric ones, so they are not used for bulk data.

## Using both together

Real protocols combine the strengths of each. In a **TLS** connection to a website, the browser and server use asymmetric cryptography during the handshake to authenticate the server and agree on a fresh symmetric **session key**. The rest of the session is encrypted with fast symmetric encryption using that key. The same pattern appears in VPNs and secure messaging.

![A diagram shows three panels. Symmetric encryption uses one shared key to lock and unlock data. Asymmetric encryption uses a public key to lock and a matching private key to unlock. A hash function turns any input into a fixed-length fingerprint that cannot be reversed; changing one character changes the fingerprint completely.](/graphics/ccst/cryptography.svg)

## Hashing

A **hash function** turns input of any size into a fixed-length value called a hash or digest. Good hash functions have three properties:

- **One-way:** you cannot recover the input from the hash.
- **Deterministic:** the same input always gives the same hash.
- **Collision resistant:** it is infeasible to find two different inputs with the same hash, and a tiny change to the input produces a completely different hash.

Hashing is not encryption; there is no key and no way to decrypt. It is used to verify integrity (compare a downloaded file's hash with the publisher's value) and to store passwords. **SHA-256** and the rest of the SHA-2 and SHA-3 families are current choices. **MD5** and **SHA-1** are broken for security purposes because collisions can be produced.

Passwords should be stored using slow, **salted** password-hashing functions such as bcrypt, scrypt, or Argon2. A **salt** is a random value added to each password before hashing, so identical passwords produce different hashes and precomputed "rainbow tables" are useless.

## Digital signatures

To sign a document, software hashes it and then encrypts the hash with the signer's private key. The recipient decrypts the signature with the signer's public key and compares it with their own hash of the document. A match proves the document has not changed (integrity) and was signed by the holder of the private key (authenticity). Because only the signer holds the private key, signatures also support **non-repudiation**: the signer cannot credibly deny signing. Software updates and drivers are signed so the operating system can reject tampered code.

## Certificates and PKI

A public key alone does not prove who owns it. A **digital certificate** binds a public key to an identity, such as a website's domain name, and is signed by a **certificate authority (CA)**. Your browser and operating system trust a set of root CAs. When a website presents a certificate, the browser checks that:

1. It was issued by a trusted CA, through a valid chain.
2. The name on the certificate matches the site you requested.
3. It has not expired or been revoked.

The system of CAs, certificates, and revocation is called **public key infrastructure (PKI)**. Certificate warnings in the browser mean one of these checks failed. Users should not click through them, and technicians should investigate the cause, which might be an expired certificate, a misconfigured server, or an on-path attack.

## Protecting data in different states

| State | Example | Typical protection |
| --- | --- | --- |
| At rest | Files on a laptop disk, database backups | Full-disk encryption (BitLocker, FileVault), encrypted backups |
| In transit | Web traffic, email between servers, remote administration | TLS (HTTPS), SSH, IPsec or TLS VPNs |
| In use | Data loaded in memory being processed | Access controls, secure enclaves, memory protections |

Encryption is only as strong as **key management**. Keys must be generated securely, stored separately from the data they protect, backed up, rotated, and destroyed when no longer needed. A BitLocker recovery key saved in a text file on the same laptop provides little protection.

## Scenario: the warning on the intranet

Staff report that the HR portal now shows "Your connection is not private." The technician checks the certificate details and finds it expired yesterday. That is a configuration problem rather than an attack, and the fix is to renew the certificate and set a reminder or automatic renewal. Had the certificate instead been issued to a different name by an unknown CA, the technician should suspect interception and escalate.

## Common misconceptions

- *"Hashing encrypts passwords."* Hashing is one-way and has no key. Encryption is reversible with the key.
- *"HTTPS means the site is safe."* HTTPS protects the connection; a phishing site can have a valid certificate for its own domain.
- *"Longer keys fix weak key handling."* A stolen key defeats any key length.

## Key takeaways

- Symmetric encryption (AES) is fast and uses one shared key; asymmetric encryption (RSA, ECC) uses a public and private key pair.
- Protocols such as TLS use asymmetric cryptography to set up a symmetric session key.
- Hashes are one-way fingerprints used for integrity and salted password storage; avoid MD5 and SHA-1.
- Digital signatures provide integrity, authenticity, and non-repudiation.
- Certificates bind public keys to identities and are trusted through CAs and PKI.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [NIST Cryptographic Standards and Guidelines](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines), accessed December 9, 2026.
- [RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446), accessed December 9, 2026.
