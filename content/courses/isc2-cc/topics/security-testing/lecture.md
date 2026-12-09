## Learning objectives

By the end of this lesson you should be able to:

- Compare vulnerability scanning, penetration testing, static and dynamic analysis, and threat modeling.
- Explain how CVE identifiers and CVSS scores help prioritize vulnerabilities.
- Describe red, blue, and purple teams and rules of engagement.
- Plan an authorized test and handle its results responsibly.

## Define the testing question and authority

Different security tests answer different questions. Every test also needs **written authorization** from someone with the authority to grant it; testing without permission can be illegal even with good intentions.

- A **vulnerability scan** identifies suspected weaknesses based on observable versions, configurations, or behaviors. **Authenticated** scans log in and see more than **unauthenticated** scans. Results need validation and prioritization because a tool may miss issues or report **false positives**.
- A **penetration test** goes further: a skilled tester attempts to exploit weaknesses, within agreed limits, to show real impact.
- **Static analysis (SAST)** inspects source code or artifacts without executing the application.
- **Dynamic analysis (DAST)** observes the running system under approved conditions.
- **Threat modeling** asks what could go wrong across assets, entry points, and trust boundaries so a team can plan controls and tests before release. Methods such as STRIDE (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege) help structure the questions.

![A diagram compares testing approaches from least to most intrusive: threat modeling on a design, static code analysis, vulnerability scanning, dynamic testing of a running app, and penetration testing that attempts exploitation. Below, three teams are shown: the blue team defends and detects, the red team simulates an authorized attacker, and the purple team combines both to improve detections. A rules of engagement checklist lists written authorization, scope, times, stop conditions, emergency contacts, and results handling.](/graphics/cc/security-testing.svg)

## Prioritize what you find

Publicly known vulnerabilities receive a **CVE** (Common Vulnerabilities and Exposures) identifier, such as CVE-2026-12345, so everyone refers to the same flaw. The **CVSS** (Common Vulnerability Scoring System) rates technical severity from 0 to 10. Severity alone is not priority: also consider whether the flaw is being **actively exploited** (for example, listed in CISA's Known Exploited Vulnerabilities catalog), whether the system is internet-facing, and how important the asset is. A medium-severity flaw on an exposed, critical system may outrank a critical one on an isolated lab machine.

## Compare testing roles

A **blue team** monitors, detects, and responds. A **red team** assesses whether defenses recognize and respond to a realistic, authorized simulation. **Purple teaming** brings the perspectives together to improve detections and measure changes. Tests may be **black box** (tester knows nothing), **gray box** (some knowledge), or **white box** (full knowledge, such as source code).

An assessment should specify, in its **rules of engagement**, written authorization, permitted systems and times, techniques allowed, stop conditions, emergency contacts, and how results will be handled. The team can evaluate defenses without publishing details that expose people or systems.

## Learn from controlled exercises

A library wants to check whether staff handle unverified entry requests consistently. An authorized exercise can evaluate reporting and visitor controls in a scoped, safety-conscious setting. Phishing, impersonation, and tailgating are behaviors defenders need to recognize. Review whether employees had an accessible reporting route and whether managers followed up. Report process gaps constructively and avoid exposing individual performance beyond the agreed audience.

For an AI workflow, threat modeling can surface risks such as sensitive data being passed to an unapproved service or unreviewed outputs triggering changes. Validate the policy boundary and check that monitors capture enough information for responders. Record findings with owners, corrective actions, and a plan to verify fixes by **retesting**. The goal is better readiness and measured improvement.

## Real-world scenario

The library hires a firm for an annual penetration test of its public website. The contract names the in-scope domains, testing hours, allowed techniques (no denial of service), and an emergency contact. The testers find an outdated plugin with a known CVE that allows admin access. They stop at proof of access, as agreed, and report it the same day because it is critical. The library patches the plugin, the testers confirm the fix, and the final report goes only to the IT manager and director.

## Turning findings into fixes

A test report is only useful if findings are fixed. Each finding should state the affected asset, evidence, severity, and a recommended fix, then be tracked in the vulnerability or risk register with an owner and a due date based on priority. Some findings cannot be fixed quickly; these need a documented risk acceptance or compensating control. Trends across tests, such as the same weakness recurring in new applications, often point to a process problem, like missing secure coding training, that is worth fixing at the source.

## Common misconceptions

- *"A clean scan means we're secure."* Scanners miss logic flaws and can only find what they check.
- *"Highest CVSS always goes first."* Exploitation, exposure, and asset value also drive priority.
- *"Testing my employer's network is fine because I work there."* Employment is not authorization to test.

## Key takeaways

- Scans find suspected weaknesses; penetration tests prove impact; SAST reads code; DAST tests running apps.
- Threat modeling finds design risks before release.
- CVE names a vulnerability; CVSS scores severity; priority also weighs exploitation, exposure, and value.
- Red attacks, blue defends, purple combines them.
- Every test needs written authorization and rules of engagement; retest fixes.

## References

- [Official ISC2 CC exam objectives](https://www.isc2.org/certifications/cc/cc-certification-exam-outline), accessed December 9, 2026.
- [NIST SP 800-115, Technical Guide to Information Security Testing and Assessment](https://csrc.nist.gov/pubs/sp/800/115/final), accessed December 9, 2026.
- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling), accessed December 9, 2026.
