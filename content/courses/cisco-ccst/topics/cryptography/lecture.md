## Learning objectives

Explain the principles behind encryption, hashes, and trust, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

The library sends daily records to a partner and stores a recovery copy on removable media.

## Core concepts

Symmetric encryption uses a shared secret and is efficient for bulk data. Asymmetric cryptography uses related public and private keys and supports functions such as signatures and key establishment. A hash summarizes bytes and cannot restore the original input. A certificate associates a public key with a named subject through a trust chain; public key infrastructure also handles certificate issuance, renewal, and revocation.

## Work through the scenario

Use a vetted protocol such as TLS for data in transit and appropriate storage encryption for data at rest. A running application usually needs some data in usable form, so protect its process, memory access, and permissions. Encryption depends on approved algorithms, sound configuration and key management. A signed software release can be checked for integrity and origin against a trusted signing key.

## Exam focus and key takeaways

A trusted signature binds verification of the data to a signer.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
