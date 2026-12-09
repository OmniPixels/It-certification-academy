## Explain why identity is a perimeter

People access cloud services from branches, homes and managed devices. The service cannot rely only on a physical network location to decide who should see records. Identity supplies a subject to evaluate. Combine proof about the identity with policy, role, and context. A workload identity can also be a subject. It may use a credential to access a storage service without signing in like a person.

## Separate directory storage and identity proof

A directory represents identities, groups and related properties. Active Directory Domain Services is a traditional Windows domain directory with capabilities such as group policy, domain join and authentication protocols like Kerberos. Microsoft Entra ID is a cloud identity and access service that supports modern application access. An identity provider verifies identities and issues proof applications can use. A platform can supply both directory and provider capabilities, but storage of identity information and issuance of proof are distinct functions.

## Trace federated access

Federation is an arrangement under which one party accepts trusted authentication proof from another. In an example, a partner library employee requests access to a shared application. The partner’s identity provider authenticates the employee and issues an assertion or token. The application validates the trusted issuer, intended audience and other properties before applying its own authorization rules. Using SAML or OpenID Connect can support such arrangements where configured. A trust relationship has scope, signing keys, and lifecycle responsibilities.

Federation can enable single sign-on, but they describe different things. Single sign-on is a user experience of reusing a sign-in across applications. Federation describes a trust pattern. The shared application still needs to decide what the visiting employee can do and to remove access when the partnership ends.

## References

- [Official SC-900 exam objectives](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900), accessed December 9, 2026.
- [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra), accessed December 9, 2026.
