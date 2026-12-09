## Learning objectives

By the end of this lesson you should be able to:

- Use `ipconfig`/`ip`, `ping`, `tracert`/`traceroute`, and `nslookup`/`dig` to locate network problems.
- Use `netstat` or `ss` to list listening ports and active connections and spot suspicious ones.
- Follow a bottom-up troubleshooting method from physical link to application.
- Recognize when a network symptom may indicate a security issue.

## Why technicians need these tools

When a user says "the internet is down," the cause could be a loose cable, a DHCP failure, a DNS problem, a firewall rule, or malware hijacking traffic. A handful of built-in command-line tools let you narrow it down in minutes. The same tools also reveal security problems: an unexpected listening port, a connection to an unfamiliar address, or a DNS server that should not be there.

## A bottom-up method

Work through the layers in order, so you do not waste time on DNS when the cable is unplugged.

![A flowchart moves from bottom to top through five checks. First, link: is the cable or Wi-Fi connected? Second, addressing: does ipconfig show a valid IP, mask, gateway and DNS? Third, local reachability: can you ping the gateway? Fourth, remote reachability: can you ping or traceroute an external IP? Fifth, name resolution: does nslookup return the right address? A side box lists netstat or ss to inspect connections when a security issue is suspected.](/graphics/ccst/endpoint-diagnostics.svg)

## 1. Check the link and address

On Windows, `ipconfig /all` shows each adapter's IP address, subnet mask, default gateway, DNS servers, MAC address, and whether DHCP is enabled. On Linux, use `ip addr` and `ip route`; on macOS, `ifconfig` or `ipconfig getifaddr en0`.

What to look for:

- **169.254.x.x** means the host could not reach a DHCP server.
- **No default gateway** means the host cannot leave its subnet.
- **Unexpected DNS servers**, especially public addresses the organization does not use, can indicate malware or a rogue DHCP server changing settings.

`ipconfig /release` and `ipconfig /renew` request a new lease. `ipconfig /flushdns` clears the local DNS cache, which can help after a DNS record changes or after cleaning up DNS-related malware.

## 2. Test reachability with ping

`ping` sends ICMP echo requests and reports replies and round-trip times. Test in order:

1. `ping 127.0.0.1` checks that the local TCP/IP stack works.
2. `ping <default gateway>` checks the local network.
3. `ping <external IP>`, such as a known public DNS server, checks internet routing without involving DNS.
4. `ping <hostname>` adds name resolution.

If step 3 works but step 4 fails, the problem is DNS. Remember that many firewalls block ICMP, so a failed ping does not always mean a host is down.

## 3. Trace the path

`tracert` (Windows) or `traceroute` (Linux, macOS) lists each router hop to a destination with response times. It shows where traffic stops or slows. A trace that leaves your network through an unfamiliar path, or hops through an address you do not recognize right after the gateway, may indicate a misconfigured or malicious route. `pathping` on Windows combines trace and packet loss statistics.

## 4. Check name resolution

`nslookup example.com` (or `dig example.com` on Linux and macOS) shows which DNS server answered and what address it returned. Compare the result against what you expect. A banking site resolving to a private address or an unfamiliar provider suggests DNS poisoning or a tampered **hosts file**. The hosts file (`C:\Windows\System32\drivers\etc\hosts` on Windows, `/etc/hosts` on Linux and macOS) overrides DNS and is a classic malware target.

## 5. Inspect connections and listening ports

`netstat -ano` on Windows lists active connections and listening ports with the owning process ID. On Linux, `ss -tulpn` does the same. Columns to read:

| Column | Meaning |
| --- | --- |
| Proto | TCP or UDP |
| Local Address | This host's IP and port; 0.0.0.0 means all interfaces |
| Foreign Address | The remote IP and port |
| State | LISTENING, ESTABLISHED, TIME_WAIT, and so on |
| PID | Process that owns the socket |

Match the PID to a program with Task Manager's Details tab or `tasklist /fi "PID eq 4321"`. Red flags include a workstation **listening** on an unusual port, many connections to one foreign address on a high port, connections to foreign countries the business has no dealings with, or a process with a random-looking name making outbound connections.

Other useful tools: `arp -a` shows the ARP cache, where two IP addresses with the same MAC address may reveal ARP spoofing. `Test-NetConnection host -Port 443` in PowerShell checks whether a specific TCP port is reachable, which helps separate firewall issues from service outages. `getmac` lists adapter MAC addresses.

## Scenario: slow browsing and strange DNS

A user reports that web pages are slow and some sites show odd advertisements. `ipconfig /all` shows the DNS server set manually to an unfamiliar public address, while every other PC uses the company's internal DNS servers. `netstat -ano` shows a process named `svchosts.exe` (note the extra "s") with connections to an overseas address. These are signs of malware, not a simple network fault. The technician disconnects the PC from the network, reports the incident following the malware response procedure, and does not just reset the DNS setting and move on.

## Common misconceptions

- *"If ping fails, the host is down."* ICMP is often blocked; test the actual service port.
- *"DNS problems mean the internet is down."* If you can reach external IP addresses, routing works and only name resolution has failed.
- *"netstat output is only for network engineers."* It is one of the fastest ways to spot malware communicating out.

## Key takeaways

- Troubleshoot bottom-up: link, addressing, gateway, remote IP, then DNS.
- `ipconfig /all` or `ip addr` reveals APIPA addresses, missing gateways, and suspicious DNS servers.
- `ping` and `tracert`/`traceroute` test reachability and path; `nslookup`/`dig` test DNS.
- `netstat -ano` or `ss -tulpn` show listening ports and connections with process IDs.
- Unexpected DNS servers, hosts file entries, listening ports, or foreign connections can indicate compromise.

## References

- [Cisco CCST Cybersecurity exam topics](https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics), accessed December 9, 2026.
- [Microsoft Learn: Windows commands](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands), accessed December 9, 2026.
- [Linux manual page: ss(8)](https://man7.org/linux/man-pages/man8/ss.8.html), accessed December 9, 2026.
