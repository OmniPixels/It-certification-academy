## Learning objectives

By the end of this lesson you should be able to:

- Classify common malware by how it spreads and what it does.
- Recognize social engineering techniques, including phishing variants, pretexting, and tailgating.
- Describe common network and password attacks.
- Identify insider threats and the kinds of threat actors behind attacks.

## Why recognizing threats matters

You cannot pick the right control until you know what you are defending against. A help desk technician who recognizes that a "password reset" email is phishing, or that a slow network is under a flood attack, can contain damage minutes after it starts instead of days later. This lesson builds a mental catalog of the threats you will meet most often.

![A tree diagram groups common threats into four branches: malware, social engineering, network attacks, and password and account attacks. Each branch lists example techniques. A note at the bottom lists threat actors: criminals, nation-states, hacktivists, and insiders.](/graphics/ccst/threat-recognition.svg)

## Malware

**Malware** is software written to cause harm. It is easiest to classify by how it spreads and what it does once it runs.

- A **virus** attaches itself to a legitimate file or program and spreads when that file is run or shared.
- A **worm** spreads on its own across a network by exploiting a vulnerability, with no user action needed. Worms can infect thousands of machines in hours.
- A **Trojan** pretends to be useful software, such as a free PDF converter or a game crack, while carrying a hidden malicious function.
- **Ransomware** encrypts files or systems and demands payment for the key. Many groups also steal data first and threaten to publish it ("double extortion").
- **Spyware** and **keyloggers** quietly collect information such as browsing activity or typed passwords.
- A **rootkit** hides deep in the operating system or firmware to conceal other malware and keep privileged access.
- A **botnet** is a group of infected devices controlled remotely, often used for spam or distributed denial-of-service attacks.
- **Fileless malware** runs in memory using built-in tools such as PowerShell, leaving few files for traditional antivirus to scan.

Many real attacks chain these together: a Trojan delivered by email installs a remote-access tool, which later deploys ransomware.

## Social engineering

**Social engineering** manipulates people rather than technology. It works because it exploits helpfulness, fear, curiosity, and authority.

- **Phishing** uses fraudulent email to trick people into clicking a link, opening an attachment, or entering credentials.
- **Spear phishing** targets a specific person or team using details about them, such as their manager's name or a real project.
- **Whaling** is spear phishing aimed at senior executives.
- **Vishing** is voice phishing over the phone; **smishing** uses text messages.
- **Business email compromise (BEC)** impersonates an executive or supplier to redirect payments.
- **Pretexting** invents a believable story ("I'm from the IT vendor and need remote access to fix your printer").
- **Tailgating** or **piggybacking** means following an authorized person through a secured door.
- **Baiting** leaves infected USB drives or offers free downloads to lure victims.

Warning signs include urgency, unusual requests for money or credentials, mismatched sender addresses, and links whose real destination differs from the displayed text. The safest response is to verify through a separate, known channel, such as calling the person at a number from the staff directory.

## Network attacks

- A **denial-of-service (DoS)** attack overwhelms a service so legitimate users cannot reach it. A **distributed denial-of-service (DDoS)** attack uses many sources at once, often a botnet.
- An **on-path attack** (formerly called man-in-the-middle) places the attacker between two parties so they can read or alter traffic. Rogue Wi-Fi access points and ARP spoofing are common methods.
- **Spoofing** fakes an identity, such as a source IP address, MAC address, email sender, or DNS response.
- **DNS poisoning** inserts false records so users are sent to an attacker's site.
- **Reconnaissance** such as port scanning is usually the first step of an attack, mapping which systems and services are reachable.

## Password and account attacks

- **Brute force** tries every possible combination; **dictionary attacks** try common words and leaked passwords.
- **Password spraying** tries a few common passwords against many accounts, staying under lockout limits.
- **Credential stuffing** reuses username and password pairs stolen from another breach, which succeeds when people reuse passwords.
- **Session hijacking** steals a token or cookie after the user has already signed in.

Multifactor authentication, unique passwords stored in a password manager, and sign-in monitoring defend against most of these.

## Who is behind attacks

**Threat actors** differ in motive and capability. Organized **cybercriminals** want money. **Nation-state** groups pursue espionage or disruption and may run long, stealthy campaigns called **advanced persistent threats (APTs)**. **Hacktivists** want publicity for a cause. **Insider threats** come from employees, contractors, or partners who misuse legitimate access, whether maliciously or by accident. Less-skilled attackers who run ready-made tools are sometimes called **script kiddies**. Knowing the likely actor helps an organization judge which threats deserve the most attention.

## Scenario: the urgent invoice

The accounts clerk at a small charity receives an email that appears to come from the director: "I'm in meetings all day. Please pay this supplier invoice today and change their bank details to the attached account." The display name is correct, but the address is a free webmail account. This is business email compromise using urgency and authority. The clerk should not reply to the email or use contact details from it. They should call the director on a known number, report the message to IT, and leave the payment details unchanged until the request is verified.

## Common misconceptions

- *"Antivirus stops all malware."* Fileless and brand-new malware often evade signature-based tools. Layered controls are needed.
- *"Phishing is easy to spot because of bad spelling."* Targeted phishing is often well written and uses real names and logos.
- *"Insider threats are always malicious."* Many insider incidents are mistakes, such as sending a file to the wrong recipient.

## Key takeaways

- Classify malware by how it spreads (virus, worm, Trojan) and what it does (ransomware, spyware, rootkit, botnet).
- Social engineering exploits human trust; verify unusual requests through a separate known channel.
- DoS, on-path, spoofing, and DNS poisoning are core network attacks; scanning is common reconnaissance.
- MFA and unique passwords defeat most password spraying and credential stuffing.
- Threat actors range from criminals and nation-states to hacktivists and insiders.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [CISA Cyber Threats and Advisories](https://www.cisa.gov/topics/cyber-threats-and-advisories), accessed December 9, 2026.
- [MITRE ATT&CK knowledge base](https://attack.mitre.org/), accessed December 9, 2026.
