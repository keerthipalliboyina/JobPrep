const networkingData = {

"Introduction to Computer Networks": [
{
title: "Introduction to Computer Networks",
youtube: "Gate Smashers Computer Networks Introduction",
notes: [
"A Computer Network is a set of interconnected computing devices that communicate and share resources (data, printers, storage) using transmission media.",
"Network Topologies: Mesh (robust, dedicated links, high cost - O(N*(N-1)/2) cables), Star (central hub/switch, single point of failure), Bus (shared backbone, reflections/collisions), Ring (token passing, unidirectional), Hybrid.",
"Types of Networks: PAN (Personal Area Network - Bluetooth), LAN (Local Area Network - Ethernet, Wi-Fi), MAN (Metropolitan Area Network - Cable TV), WAN (Wide Area Network - Internet).",
"Transmission Modes: Simplex (unidirectional - Keyboard/Monitor), Half-Duplex (bidirectional but one at a time - Walkie-Talkie), Full-Duplex (simultaneous bidirectional - Telephone/Ethernet)."
],
interview: [
"What is a Computer Network and what are its primary goals?",
"Compare Mesh, Star, Bus, and Ring topologies with their pros and cons.",
"What is the difference between LAN, MAN, and WAN?",
"Distinguish Simplex, Half-Duplex, and Full-Duplex communication with examples.",
"What is Bandwidth vs Throughput vs Latency?"
]
}
],

"OSI Model": [
{
title: "7-Layer OSI Reference Model",
youtube: "Gate Smashers OSI Model",
notes: [
"OSI (Open Systems Interconnection) is a 7-layer theoretical conceptual model developed by ISO to standardize communication.",
"Layer 7 - Application Layer: User interface, network services (HTTP, FTP, SMTP, DNS). PDU: Data.",
"Layer 6 - Presentation Layer: Data translation, encryption/decryption (SSL/TLS), compression (JPEG, MP3). PDU: Data.",
"Layer 5 - Session Layer: Session establishment, maintenance, synchronization, and dialog control. PDU: Data.",
"Layer 4 - Transport Layer: End-to-end connection, segmentation/reassembly, flow control, error recovery (TCP, UDP). PDU: Segment / Datagram.",
"Layer 3 - Network Layer: Host-to-host delivery, logical addressing (IP), path determination & routing. PDU: Packet.",
"Layer 2 - Data Link Layer: Node-to-node framing, physical addressing (MAC), error detection (CRC), flow control (CSMA/CD). PDU: Frame.",
"Layer 1 - Physical Layer: Raw bit stream transmission over physical medium (cables, radio waves, repeaters, hubs). PDU: Bit."
],
interview: [
"Explain all 7 layers of the OSI model with their key responsibilities.",
"Which layer is responsible for routing, framing, and encryption?",
"What are the PDUs (Protocol Data Units) at each OSI layer?",
"How does Data Encapsulation and Decapsulation take place in the OSI stack?",
"What is the difference between End-to-End delivery and Hop-to-Hop delivery?"
]
}
],

"TCP/IP Model": [
{
title: "TCP/IP Protocol Suite",
youtube: "Gate Smashers TCP IP Model",
notes: [
"TCP/IP Model (DoD Model) is the practical 4-layer architecture of the modern Internet.",
"1. Application Layer (Combines OSI 5, 6, 7): HTTP, HTTPS, SSH, DNS, SMTP, FTP.",
"2. Transport Layer (Corresponds to OSI 4): TCP (reliable, connection-oriented) and UDP (unreliable, connectionless).",
"3. Internet Layer (Corresponds to OSI 3): IP (IPv4, IPv6), ICMP (ping, error reporting), ARP, IGMP.",
"4. Network Access Layer (Combines OSI 1, 2): Ethernet, Wi-Fi, PPP, physical hardware interfaces."
],
interview: [
"What are the differences between OSI Model and TCP/IP Model?",
"Why did the TCP/IP model succeed in the real world over OSI?",
"Which layer in TCP/IP handles logical addressing and routing?",
"What protocols reside in the Internet Layer of TCP/IP?"
]
}
],

"IP Addressing": [
{
title: "IPv4 and IPv6 Addressing",
youtube: "Gate Smashers IP Addressing",
notes: [
"IPv4: 32-bit address represented in dotted decimal (4 octets, e.g., 192.168.1.1). Total address space = 2^32 ≈ 4.3 billion.",
"IPv4 Classes: Class A (1-126, default /8), Class B (128-191, default /16), Class C (192-223, default /24), Class D (224-239, Multicast), Class E (240-255, Experimental). (127.0.0.1 is Loopback).",
"Private IP Ranges (RFC 1918): Class A (10.0.0.0/8), Class B (172.16.0.0/12), Class C (192.168.0.0/16).",
"IPv6: 128-bit address represented in 8 groups of 4 hexadecimal digits separated by colons (e.g., 2001:0db8:85a3::8a2e:0370:7334). Address space = 2^128 (virtually inexhaustible).",
"NAT (Network Address Translation): Maps multiple private IP addresses to a single public IP, conserving IPv4 addresses."
],
interview: [
"What is the difference between IPv4 and IPv6?",
"What are Private IP addresses and why are they not routable on the public Internet?",
"What is NAT (Network Address Translation) and PAT (Port Address Translation)?",
"What is the significance of 127.0.0.1 and 0.0.0.0?",
"Explain Classful Addressing and its limitations."
]
}
],

"Subnetting": [
{
title: "Subnetting & CIDR (Classless Inter-Domain Routing)",
youtube: "Gate Smashers Subnetting",
notes: [
"Subnetting: The practice of dividing a single large network into smaller sub-networks (subnets) to improve performance, security, and address utilization.",
"Subnet Mask: A 32-bit number that separates the Network ID portion from the Host ID portion (e.g., 255.255.255.0 = /24).",
"CIDR Notation: Expresses subnet mask by prefix length (/N). Example: 192.168.1.0/26 has 26 network bits and 6 host bits.",
"Formulas: Number of Subnets = 2^(borrowed network bits); Number of Usable Hosts per Subnet = 2^(host bits) - 2 (subtracting Network ID and Broadcast ID).",
"FLSM (Fixed Length Subnet Mask) vs VLSM (Variable Length Subnet Mask): VLSM allows arbitrary subnet sizes based on exact host requirements."
],
interview: [
"What is Subnetting and why is it used?",
"What is CIDR notation and how does it prevent IPv4 address exhaustion?",
"Why do we subtract 2 when calculating usable hosts per subnet?",
"For IP 192.168.10.0/27, find the Subnet Mask, Total Subnets, and Usable Hosts per subnet.",
"What is the difference between FLSM and VLSM?"
]
}
],

"MAC Address": [
{
title: "MAC Address & ARP/RARP",
youtube: "Gate Smashers MAC Address",
notes: [
"MAC (Media Access Control) Address: Physical/Hardware address permanently burned into the Network Interface Card (NIC).",
"Format: 48-bit (6 octets) hexadecimal format (e.g., 00:1A:2B:3C:4D:5E). First 24 bits = OUI (Organizationally Unique Identifier assigned by IEEE); Last 24 bits = NIC specific identifier.",
"ARP (Address Resolution Protocol): Resolves an IP address (Network layer) to a physical MAC address (Data Link layer). Uses ARP Request (Broadcast) and ARP Reply (Unicast).",
"RARP (Reverse ARP) / BOOTP / DHCP: Resolves MAC address to IP address.",
"ARP Spoofing/Poisoning: Malicious attack where an attacker sends fake ARP messages to link their MAC with the IP of a legitimate server/gateway."
],
interview: [
"What is a MAC Address and how does it differ from an IP Address?",
"How does ARP (Address Resolution Protocol) work step-by-step?",
"What is ARP Cache and ARP Poisoning?",
"Can two devices on the Internet have the same MAC address? What about the same IP address?"
]
}
],

"Routing": [
{
title: "Routing & Routing Algorithms",
youtube: "Gate Smashers Routing Algorithms",
notes: [
"Routing: The process of selecting paths across multiple networks to forward packets from source to destination.",
"Static Routing: Routes manually configured by network administrator. Non-adaptive, secure, but does not adapt to link failures.",
"Dynamic Routing: Routers automatically learn and adjust paths using routing protocols based on network topology changes.",
"Distance Vector Routing (RIP): Uses Bellman-Ford algorithm; metric is Hop Count (max 15). Suffers from Count-to-Infinity problem (mitigated by Split Horizon and Poison Reverse).",
"Link State Routing (OSPF): Uses Dijkstra's Shortest Path First (SPF) algorithm; builds complete topology map (LSA database); metric is Cost/Bandwidth.",
"BGP (Border Gateway Protocol): Path Vector exterior gateway protocol used to route traffic between Autonomous Systems (AS) across the entire Internet."
],
interview: [
"What is Routing and what is the function of a Routing Table?",
"Explain Distance Vector Routing vs Link State Routing.",
"How does OSPF differ from RIP?",
"What is the Count-to-Infinity problem and how is it resolved?",
"What is BGP and why is it called the protocol that runs the Internet?"
]
}
],

"Switching": [
{
title: "Switching Techniques & VLANs",
youtube: "Gate Smashers Circuit Switching vs Packet Switching",
notes: [
"Switching: Mechanism of transferring data between network devices across network segments.",
"Circuit Switching: Dedicated physical communication path established before data transfer (e.g., traditional telephone network). Fixed bandwidth, no reordering, wasted resources during idle time.",
"Packet Switching: Data broken into independent packets containing headers and payloads. Shared bandwidth, dynamic routing, efficient resource utilization. Types: Datagram (connectionless) and Virtual Circuit (connection-oriented).",
"Layer 2 Switch: Forwards frames based on MAC address table (CAM Table); maintains separate collision domain per port, but single broadcast domain.",
"VLAN (Virtual LAN): Logical grouping of network devices regardless of physical location, dividing a switch into multiple broadcast domains."
],
interview: [
"What is the difference between Circuit Switching, Packet Switching, and Message Switching?",
"What is a Collision Domain vs a Broadcast Domain?",
"How does a Switch learn MAC addresses (flooding, learning, forwarding)?",
"What is a VLAN and what are its advantages?"
]
}
],

"TCP": [
{
title: "TCP (Transmission Control Protocol)",
youtube: "Gate Smashers TCP Header",
notes: [
"TCP: Reliable, connection-oriented, byte-stream Transport Layer protocol (RFC 793).",
"TCP 3-Way Handshake (Connection Establishment): 1) Client -> SYN, 2) Server -> SYN + ACK, 3) Client -> ACK.",
"TCP 4-Way Handshake (Connection Termination): 1) Client -> FIN, 2) Server -> ACK, 3) Server -> FIN, 4) Client -> ACK (Client enters TIME_WAIT).",
"Reliability Features: Sequence Numbers, Acknowledgments (Cumulative ACK), Checksum, Retransmission Timer (RTO).",
"Flow Control: Sliding Window protocol prevents sender from overwhelming receiver buffer.",
"Congestion Control: Slow Start (exponential cwnd growth), Congestion Avoidance (linear AIMD growth), Fast Retransmit (3 duplicate ACKs), Fast Recovery."
],
interview: [
"Explain the TCP 3-Way Handshake and 4-Way Termination process.",
"How does TCP provide reliable communication over an unreliable IP network?",
"What is the TCP Sliding Window Protocol and how does it achieve Flow Control?",
"Explain TCP Congestion Control mechanisms (Slow Start, AIMD, Fast Retransmit).",
"Why is there a TIME_WAIT state in TCP connection teardown?"
]
}
],

"UDP": [
{
title: "UDP (User Datagram Protocol)",
youtube: "Gate Smashers UDP Protocol",
notes: [
"UDP: Lightweight, connectionless, unreliable Transport Layer protocol (RFC 768).",
"Characteristics: Minimal 8-byte header (Source Port, Destination Port, Length, Checksum); no handshake, no flow control, no congestion control, no retransmissions.",
"Advantages: Low latency, minimal overhead, supports broadcasting and multicasting.",
"Use Cases: Real-time streaming (VoIP, video calls), Online Gaming, DNS queries, DHCP, SNMP, NTP, QUIC (HTTP/3)."
],
interview: [
"What is the difference between TCP and UDP? When would you choose UDP over TCP?",
"Why do DNS and DHCP use UDP instead of TCP?",
"Why is UDP preferred in multiplayer real-time games and video conferencing?",
"What is the size of the UDP header compared to the TCP header?"
]
}
],

"HTTP & HTTPS": [
{
title: "HTTP, HTTPS & HTTP/2 / HTTP/3",
youtube: "Gate Smashers HTTP vs HTTPS",
notes: [
"HTTP (HyperText Transfer Protocol): Stateless Application Layer protocol operating over TCP port 80.",
"HTTP Methods: GET (retrieve), POST (create), PUT (replace), PATCH (partial update), DELETE (remove), HEAD, OPTIONS.",
"HTTP Status Codes: 1xx (Informational), 2xx (Success - 200 OK, 201 Created), 3xx (Redirection - 301 Permanent, 302 Temporary), 4xx (Client Error - 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found), 5xx (Server Error - 500 Internal Error, 502 Bad Gateway, 503 Unavailable).",
"HTTPS: Secure HTTP running over TLS/SSL (port 443). Provides Authentication (Digital Certificates), Encryption (Asymmetric key exchange + Symmetric bulk data), and Data Integrity (HMAC).",
"HTTP/1.1 vs HTTP/2 vs HTTP/3: HTTP/1.1 (Keep-Alive, head-of-line blocking); HTTP/2 (Multiplexing binary frames over single TCP stream, Header compression HPACK); HTTP/3 (runs over QUIC / UDP, eliminates TCP head-of-line blocking)."
],
interview: [
"What happens step-by-step when you type https://www.google.com in your browser?",
"What is the difference between HTTP and HTTPS? Explain the SSL/TLS Handshake.",
"What are the common HTTP status codes (200, 301, 400, 401, 403, 404, 500, 502)?",
"What is the difference between GET and POST requests?",
"How does HTTP/2 improve upon HTTP/1.1? What is HTTP/3 (QUIC)?"
]
}
],

"DNS": [
{
title: "DNS (Domain Name System)",
youtube: "Gate Smashers DNS Protocol",
notes: [
"DNS: The distributed hierarchical phonebook of the Internet that translates human-readable domain names (e.g., google.com) to machine-readable IP addresses (e.g., 142.250.190.46). Uses UDP/TCP port 53.",
"DNS Hierarchy: 1) Root DNS Servers (.), 2) Top-Level Domain (TLD) Servers (.com, .org, .edu), 3) Authoritative DNS Servers (nameserver holding actual domain record).",
"DNS Resolution Types: Recursive Query (resolver handles full resolution for client) vs Iterative Query (server replies with referral to next nameserver in chain).",
"Common DNS Records: A (IPv4), AAAA (IPv6), CNAME (Canonical Alias), MX (Mail Exchange), TXT (Verification/SPF/DKIM), NS (Name Server), PTR (Reverse lookup)."
],
interview: [
"How does DNS resolution work step-by-step?",
"What is the difference between Recursive and Iterative DNS queries?",
"Explain common DNS record types (A, AAAA, CNAME, MX, NS, TXT).",
"What is DNS Caching and where does caching occur (Browser, OS, Router, ISP resolver)?",
"What is DNS Spoofing / Cache Poisoning?"
]
}
],

"DHCP": [
{
title: "DHCP (Dynamic Host Configuration Protocol)",
youtube: "Gate Smashers DHCP Protocol",
notes: [
"DHCP: Application Layer protocol that dynamically assigns IP addresses, subnet masks, default gateways, and DNS servers to client devices. Uses UDP Port 67 (Server) and Port 68 (Client).",
"DORA Process: 1) Discover (Client broadcasts DHCPDISCOVER), 2) Offer (DHCP Server broadcasts DHCPOFFER with IP), 3) Request (Client broadcasts DHCPREQUEST accepting offer), 4) Acknowledge (Server sends DHCPACK confirming lease).",
"Lease Time: The duration for which an assigned IP address is valid before the client must renew via DHCPREQUEST."
],
interview: [
"What is DHCP and what problem does it solve?",
"Explain the DORA process in DHCP step-by-step.",
"Why are DHCP Discover and Request messages broadcasted instead of unicasted?",
"What happens when a DHCP lease expires?"
]
}
],

"FTP": [
{
title: "FTP (File Transfer Protocol) & SFTP",
youtube: "Gate Smashers FTP Protocol",
notes: [
"FTP: Application layer protocol used to transfer files between client and server (RFC 959). Uses two separate TCP connections (Out-of-Band control):",
"1. Control Connection (Port 21): Transmits commands, credentials, and responses; remains open throughout session.",
"2. Data Connection (Port 20): Created dynamically and closed after each file or directory listing transfer.",
"Active vs Passive Mode: In Active mode, client opens port and server connects; in Passive mode (PASV), server opens random high port to bypass client-side firewalls.",
"SFTP (SSH File Transfer Protocol) vs FTPS: SFTP runs securely over SSH (Port 22); FTPS runs FTP over SSL/TLS (Port 990)."
],
interview: [
"Why does FTP use two separate connections (Control and Data)?",
"What is the difference between Active FTP and Passive FTP?",
"What is the difference between FTP, FTPS, and SFTP?"
]
}
],

"Email Protocols": [
{
title: "Email Protocols: SMTP, POP3 & IMAP",
youtube: "Gate Smashers SMTP POP3 IMAP",
notes: [
"SMTP (Simple Mail Transfer Protocol - Port 25/587): Push protocol used by client to send email to mail server, and between mail servers (MTA).",
"POP3 (Post Office Protocol v3 - Port 110/995): Pull protocol that downloads emails from server to local client and deletes them from server by default (single-device model).",
"IMAP (Internet Message Access Protocol - Port 143/993): Pull protocol that synchronizes email messages across multiple devices directly on the mail server (multi-device cloud model)."
],
interview: [
"What is the difference between SMTP, POP3, and IMAP?",
"Why is SMTP called a push protocol while POP3/IMAP are pull protocols?",
"Why is IMAP preferred over POP3 in modern email clients?"
]
}
],

"Network Security": [
{
title: "Network Security, Firewalls & Cryptography",
youtube: "Gate Smashers Network Security",
notes: [
"CIA Triad: Confidentiality (encryption), Integrity (hashing/signatures), Availability (redundancy/DDoS protection).",
"Firewall: Hardware or software security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules. Types: Packet Filtering, Stateful Inspection, Next-Gen (NGFW) Application-level.",
"Symmetric vs Asymmetric Encryption: Symmetric uses same key (AES, DES - fast); Asymmetric uses public/private key pair (RSA, ECC - used for key exchange).",
"Attacks: DoS/DDoS, Man-in-the-Middle (MitM), Phishing, SQL Injection, Cross-Site Scripting (XSS), IP Spoofing."
],
interview: [
"Explain the CIA Triad in network security.",
"What is a Firewall and how does a Stateful Firewall differ from a Packet Filtering Firewall?",
"What is the difference between Symmetric and Asymmetric Encryption?",
"What is a DDoS attack and how do CDNs/rate limiters mitigate it?",
"What is a Digital Signature and how does it provide Non-Repudiation?"
]
}
],

"Common Protocols": [
{
title: "Essential Internet Protocols Overview",
youtube: "Gate Smashers Computer Networks Protocols",
notes: [
"ICMP (Internet Control Message Protocol): Used for network diagnostics, error reporting, and ping/traceroute.",
"SNMP (Simple Network Management Protocol - Port 161): Manages and monitors network devices (routers, switches).",
"SSH (Secure Shell - Port 22): Secure encrypted remote terminal login and command execution.",
"Telnet (Port 23): Unencrypted legacy remote login (insecure).",
"NTP (Network Time Protocol - Port 123): Synchronizes computer clock times over network."
],
interview: [
"What is ICMP and how does the ping command use it?",
"How does Traceroute work using IP TTL (Time To Live)?",
"Why is SSH used instead of Telnet?"
]
}
],

"Important Ports": [
{
title: "Important Standard Networking Port Numbers",
youtube: "Gate Smashers Well Known Ports",
notes: [
"Port Numbers range from 0 to 65535 (16-bit integer). Divided into: Well-Known Ports (0-1023), Registered Ports (1024-49151), Dynamic/Private Ports (49152-65535).",
"Essential Port Numbers: HTTP (80), HTTPS (443), FTP (20/21), SSH/SFTP (22), Telnet (23), SMTP (25), DNS (53), DHCP (67/68), TFTP (69), POP3 (110), NTP (123), IMAP (143), SNMP (161), LDAP (389), MySQL (3306), PostgreSQL (5432), Redis (6379), MongoDB (27017)."
],
interview: [
"What is a Port Number and why is it necessary for socket communication?",
"List standard port numbers for HTTP, HTTPS, SSH, DNS, MySQL, and SMTP.",
"What is the range of Well-Known Ports vs Ephemeral Ports?"
]
}
],

"Network Commands": [
{
title: "Essential CLI Network Troubleshooting Commands",
youtube: "Gate Smashers Network Commands",
notes: [
"ping: Tests network connectivity and round-trip latency to a host using ICMP Echo Request/Reply.",
"traceroute / tracert: Traces the exact hop-by-hop path packets take to a destination using increasing TTL values.",
"ipconfig / ifconfig / ip a: Displays current network interface IP configuration, MAC, and gateway.",
"netstat / ss: Displays active TCP/UDP connections, listening ports, and routing tables.",
"nslookup / dig: Queries DNS servers for domain records and reverse lookups.",
"arp -a: Displays current ARP cache table (IP-to-MAC mappings)."
],
interview: [
"What does the ping command do and what does Request Timed Out mean?",
"How does traceroute work internally using TTL?",
"What command would you use to check all active listening ports on a server?"
]
}
],

"Interview Questions": [
{
title: "Top Computer Networks Placement Interview Questions",
youtube: "Gate Smashers Computer Networks Interview",
notes: [
"Top 10 Most Frequently Asked Networking Interview Questions in Software Placements:",
"1. What happens when you type a URL into a browser?",
"2. OSI Model vs TCP/IP Model with layer responsibilities.",
"3. TCP 3-Way Handshake and 4-Way Termination.",
"4. TCP vs UDP comparison and use cases.",
"5. How DNS resolution works with all record types.",
"6. IP Addressing, Subnetting, and CIDR calculation.",
"7. HTTP vs HTTPS and SSL/TLS Handshake.",
"8. ARP vs RARP and MAC vs IP.",
"9. Flow control (Sliding Window) vs Congestion control (AIMD).",
"10. Symmetric vs Asymmetric cryptography."
],
interview: [
"Explain what happens when you type https://www.google.com in detail (DNS, TCP Handshake, TLS Handshake, HTTP GET, Rendering).",
"Why is TCP connection-oriented and reliable while IP is connectionless?",
"What is MTU (Maximum Transmission Unit) and Packet Fragmentation?",
"What is the difference between Symmetric NAT and Full Cone NAT?",
"How does a VPN (Virtual Private Network) secure remote traffic?"
]
}
]

};