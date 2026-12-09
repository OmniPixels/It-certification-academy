## Learning objectives

Explain the principles behind operating system hardening, apply them to an IT support scenario, and justify a response using the available evidence.

## Start with a support case

A public workstation must run office software without letting patrons change system settings.

## Core concepts

Windows, macOS, and Linux enforce file permissions and separate ordinary from elevated actions. Use least privilege, system updates, approved applications, and host firewalls to reduce exposure. Microsoft Defender Antivirus is an example of built-in endpoint protection. A command-line shell or PowerShell can inspect and administer an endpoint, and elevated commands require deliberate authorization.

## Work through the scenario

Give patrons standard accounts and use separate managed administrative access. Check application and file permissions with a standard account after applying a baseline. Unexpected privilege escalation is a sign to investigate. Record which setting is managed centrally before editing local settings that a policy may overwrite.

## Exam focus and key takeaways

A standard account limits the effect of mistakes and compromised applications.

## References

- [Cisco CCST Cybersecurity exam outline](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 8, 2026.
