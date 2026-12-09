## Learning objectives

By the end of this lesson you should be able to:

- Explain why hardware and software inventories are the foundation of endpoint security.
- Describe how mobile device management (MDM) and unified endpoint management enforce policy.
- Compare company-owned and bring-your-own-device (BYOD) approaches.
- Describe compliance checks and what happens when a device fails them.

## You cannot protect what you do not know about

The first two safeguards in the widely used CIS Controls are an inventory of enterprise assets and an inventory of software. That ordering is deliberate. Patching, monitoring, encryption, and incident response all assume you know which devices exist, who owns them, what they run, and where they are. An unknown laptop that missed every update is exactly where attackers get in. NIST's Cybersecurity Framework places asset management in its **Identify** function for the same reason.

## Hardware inventory

A useful hardware inventory records, for each device:

- **Identifiers:** asset tag, serial number, hostname, MAC addresses.
- **Ownership:** assigned user, department, and business owner.
- **Location** and network segment.
- **Type and model,** operating system and version.
- **Lifecycle dates:** purchase, warranty end, and planned replacement.
- **Security state:** encryption status, management agent present, last check-in.

Inventory is maintained through a combination of sources: purchasing records, the device management platform, network discovery (DHCP logs, switch port data, network scans), and NAC records of what connects. Comparing these sources finds **unmanaged devices**, which are devices seen on the network that are missing from the management system.

## Software inventory

A software inventory lists installed applications and versions on each device. It lets you:

- Find vulnerable versions quickly when a new flaw is announced.
- Detect **unauthorized software** ("shadow IT"), such as unapproved remote-access tools or file-sharing apps.
- Identify **end-of-life** software that no longer gets security updates.
- Manage licenses.

An **approved software list** defines what may be installed. **Application allowlisting** enforces it technically, while a denylist blocks specific known-bad or unwanted programs.

![A cycle diagram shows asset management in five stages: procure and register the device, enroll it in device management, apply policy and monitor compliance, maintain with updates and reviews, and retire by wiping data and updating the inventory. In the center, the inventory database links to each stage.](/graphics/ccst/endpoint-compliance.svg)

## Endpoint management and policy

**Mobile device management (MDM)** and **unified endpoint management (UEM)** platforms, such as Microsoft Intune, Jamf, or similar tools, enroll laptops, phones, and tablets so IT can manage them centrally. Typical policies include:

- Require a screen lock with a PIN, password, or biometric, and auto-lock after a short idle time.
- Require full-disk or device encryption.
- Require a minimum OS version and install updates within a set time.
- Require endpoint protection to be running.
- Block jailbroken or rooted devices, which bypass the OS security model.
- Push Wi-Fi, VPN, and email profiles so users do not configure them by hand.
- Allow **remote lock** and **remote wipe** if a device is lost or stolen.

**Mobile application management (MAM)** protects company data inside specific apps, for example preventing copy and paste from a work email app into a personal app, without managing the whole device.

## Company-owned versus BYOD

| Model | Description | Security trade-off |
| --- | --- | --- |
| Company-owned, business only (COBO) | Device for work use only | Strongest control; IT manages the full device |
| Company-owned, personally enabled (COPE) | Company device with allowed personal use | Strong control with some flexibility |
| Choose your own device (CYOD) | User picks from approved models; company owns | Fewer models to support and secure |
| Bring your own device (BYOD) | Personal device used for work | Lowest cost; privacy limits how much IT can control |

With BYOD, organizations usually manage only a **work profile** or container (for example, Android Work Profile or app protection policies) and can selectively wipe company data without touching personal photos. An **acceptable use policy** and BYOD agreement explain what IT can see and do on personal devices.

## Compliance checks and enforcement

A **compliance policy** defines the minimum standard a device must meet. The management platform reports each device as compliant or non-compliant, and **conditional access** can block non-compliant devices from company resources until they are fixed. For example, a laptop without disk encryption might lose access to email and file shares, with a message telling the user how to fix it. This links endpoint policy directly to the access controls from earlier lessons.

## Retiring devices

When a device reaches end of life or is lost, update the inventory, revoke its certificates and access, and **sanitize** its storage before reuse or disposal. Options range from a secure wipe or cryptographic erase (destroying the encryption key) to physical destruction for highly sensitive data. Keep a record, sometimes called a certificate of destruction, for audits.

## Scenario: the unmanaged laptop

A network scan finds a laptop on the staff VLAN that does not appear in Intune. DHCP logs show its hostname, and the switch port maps to the marketing area. It turns out to be a personal laptop a new employee brought from home. It has an outdated OS and no endpoint protection. The technician moves it to the guest network, explains the BYOD policy, and either enrolls it in the BYOD program or issues a company laptop. The team then enables 802.1X so unmanaged devices cannot join the staff VLAN in future.

## Common misconceptions

- *"Inventory is an accounting task."* It is a security control: unknown assets are unpatched and unmonitored.
- *"MDM means IT can read personal messages on BYOD phones."* Properly configured BYOD management is limited to work data.
- *"Deleting files is enough before disposal."* Deleted files can often be recovered; sanitize or cryptographically erase the drive.

## Key takeaways

- Hardware and software inventories are the foundation of endpoint security.
- Combine purchasing, management, and network discovery data to find unmanaged devices.
- MDM and UEM enforce screen lock, encryption, updates, and remote wipe.
- BYOD trades control for cost and convenience; manage work data separately.
- Compliance policies plus conditional access block unhealthy devices; sanitize devices at retirement.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [CIS Critical Security Controls](https://www.cisecurity.org/controls), accessed December 9, 2026.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), accessed December 9, 2026.
