## Learning objectives

By the end of this lesson you should be able to:

- Compare WEP, WPA, WPA2, and WPA3 and choose an appropriate security mode.
- Distinguish Personal (pre-shared key) and Enterprise (802.1X) authentication.
- Recognize wireless threats such as rogue access points, evil twins, and deauthentication attacks.
- Configure a small-office wireless network securely, including guest access.

## Why wireless needs extra care

Wired traffic stays inside cables in your building. Wireless signals pass through walls into the car park and the office next door. Anyone within range can capture the frames, try to join the network, or set up a fake network with the same name. Wireless security therefore relies heavily on strong authentication and encryption, plus careful configuration of the access points (APs).

## The evolution of Wi-Fi security

| Standard | Encryption | Status |
| --- | --- | --- |
| Open | None | Traffic readable by anyone nearby unless the application encrypts it |
| WEP | RC4 | Broken; can be cracked in minutes. Never use. |
| WPA | TKIP | Deprecated interim fix. Do not use. |
| WPA2 | AES-CCMP | Widely supported; acceptable with a strong passphrase or Enterprise mode |
| WPA3 | AES (GCMP in Enterprise 192-bit mode) | Current standard; SAE handshake resists offline password guessing |

**WPA3-Personal** replaces the WPA2 pre-shared key handshake with **SAE** (Simultaneous Authentication of Equals). With WPA2-Personal, an attacker who captures one handshake can try millions of passwords offline. SAE prevents that, so each guess requires interacting with the AP. WPA3 also requires **Protected Management Frames (PMF)**, which defends against forged disconnect messages. Where older devices cannot use WPA3, **WPA2/WPA3 transition mode** lets both connect, though it keeps some WPA2 weaknesses.

**Enhanced Open (OWE)** encrypts traffic on open networks, such as a café's guest Wi-Fi, without a password, protecting users from passive eavesdropping.

## Personal versus Enterprise

**Personal mode** (PSK or SAE) uses one shared passphrase for everyone. It is simple but has drawbacks: when a staff member leaves, they still know the passphrase, and changing it means reconfiguring every device. Use a long, random passphrase and change it when people with knowledge of it leave.

**Enterprise mode** uses **802.1X** with a RADIUS server. Each user or device authenticates with its own credentials or certificate through an **EAP** method, such as EAP-TLS (certificates) or PEAP (username and password inside a TLS tunnel). Disabling one account removes that person's access without affecting anyone else, and the RADIUS logs show exactly who connected. Enterprise mode is the right choice once an organization has more than a handful of staff or handles sensitive data.

![A diagram of a small office wireless design. A wireless controller manages two access points. A staff SSID uses WPA3-Enterprise with 802.1X and a RADIUS server, and maps to the staff VLAN. A guest SSID uses WPA3-Personal or Enhanced Open with client isolation and maps to a guest VLAN that can reach only the internet. Outside the building, a rogue evil twin access point broadcasts the same staff SSID name.](/graphics/ccst/wireless-security.svg)

## Wireless threats

- A **rogue access point** is any unauthorized AP connected to the network, such as one an employee plugs in for convenience. It creates an unmanaged door into the wired network.
- An **evil twin** is an attacker's AP that copies a legitimate network name (SSID) to lure users into connecting, then captures their traffic or credentials.
- A **deauthentication attack** sends forged disconnect frames to knock clients off so they reconnect, perhaps to an evil twin, or so the attacker can capture a handshake. PMF blocks forged deauthentication frames.
- **Jamming** floods the radio frequency with noise, causing a denial of service.
- **War driving** means scanning for networks from a vehicle to find weak or open ones.
- **WPS** (Wi-Fi Protected Setup) PIN mode can be brute-forced in hours; disable WPS.

Wireless intrusion prevention features on controllers and APs can detect rogue APs and evil twins by comparing broadcast SSIDs and connected MAC addresses against the authorized list.

## Hardening a small-office wireless network

1. Use **WPA3-Enterprise** for staff where possible, or WPA3-Personal with a long random passphrase.
2. **Change default admin credentials** on APs and the controller, and update their firmware.
3. **Disable WPS** and legacy protocols (WEP, TKIP).
4. Create a separate **guest SSID** mapped to a guest VLAN that can reach only the internet, with **client isolation** so guests cannot reach each other.
5. Place **IoT devices** that only support WPA2-Personal on their own SSID and VLAN.
6. Manage APs only from the management network, using HTTPS or SSH.
7. Enable **rogue AP detection** and review alerts.
8. Adjust transmit power so the signal covers the office without extending far beyond it.

Hiding the SSID and filtering by MAC address are weak controls. Hidden SSIDs are revealed whenever clients connect, and MAC addresses can be copied. They may reduce casual attention but should never replace WPA2 or WPA3 encryption.

## Scenario: the clinic's shared passphrase

A dental clinic uses one WPA2-Personal passphrase for staff, patients, and the imaging equipment. The passphrase is printed on a sign in the waiting room. Anyone who joins can reach the practice management server. The recommended fix is to create a staff SSID using WPA3-Enterprise with individual accounts, a guest SSID for patients that can only reach the internet, and a separate SSID and VLAN for the imaging equipment. The old shared network is retired once devices move.

## Common misconceptions

- *"Hiding the SSID makes the network invisible."* Client probes and connections reveal it to anyone listening.
- *"MAC filtering stops intruders."* Attackers see allowed MAC addresses in the air and copy them.
- *"Guest Wi-Fi is harmless."* Without a separate VLAN and isolation, guests can reach internal devices.

## Key takeaways

- Never use WEP or WPA with TKIP. Use WPA3 where possible, WPA2-AES where necessary.
- WPA3's SAE resists offline password cracking; PMF blocks forged deauthentication.
- Enterprise mode (802.1X with RADIUS) gives individual credentials, easy revocation, and accountability.
- Watch for rogue APs, evil twins, and deauthentication attacks, and disable WPS.
- Separate staff, guest, and IoT wireless networks onto different VLANs.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [Wi-Fi Alliance: Wi-Fi security](https://www.wi-fi.org/discover-wi-fi/security), accessed December 9, 2026.
- [NIST SP 800-153, Guidelines for Securing Wireless Local Area Networks](https://csrc.nist.gov/pubs/sp/800/153/final), accessed December 9, 2026.
