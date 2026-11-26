import { CyberDataset } from '../types';

export const CYBER_DATASETS: CyberDataset[] = [
  {
    id: 'DS-01',
    name: 'AB-TRAP Framework for Dataset Generation',
    domain: 'Network & Traffic',
    url: 'https://github.com/c2dc/AB-TRAP/',
    description: 'Five-step ML dataset framework generating LAN and Internet attack/bonafide traffic using VM & container virtualization for realized model evaluation.',
    mlFeatures: ['TCP/IP Flow Vectors', 'SYN/ACK Ratios', 'Containerized LAN & WAN Traffic'],
    mappedArchetype: 'Botnet C2 & Encrypted Flow Anomaly',
    sampleIncident: {
      title: 'LAN Port-Scan & TCP SYN Flood Probe (AB-TRAP Pattern)',
      description: 'Containerized network sensor flagged anomalous SYN scan burst and C2 handshake matching AB-TRAP attack dataset signature.',
      severity: 'HIGH',
      category: 'Network & Availability',
      affectedAsset: 'edge-lan-gateway-01',
      environment: 'production',
      detectionSource: 'AB-TRAP ML Flow Classifier',
      evidence: 'NetFlow telemetry showing 18,400 half-open SYN packets/sec across internal subnets.',
      tags: ['AB-TRAP', 'DDoS', 'Flow-Anomaly', 'Network']
    }
  },
  {
    id: 'DS-02',
    name: 'HIKARI-2021 Datasets',
    domain: 'Network & Traffic',
    url: 'https://zenodo.org/record/5199540',
    description: 'Encrypted synthetic cyber-attack and benign network traffic captures used to train TLS-aware intrusion classifiers without payload decryption.',
    mlFeatures: ['Encrypted TLS Metadata', 'JA3 Fingerprints', 'Inter-Packet Timing'],
    mappedArchetype: 'Botnet C2 & Encrypted Flow Anomaly',
    sampleIncident: {
      title: 'Encrypted TLS Attack Flow & C2 Tunneling (HIKARI-2021)',
      description: 'Encrypted traffic analyzer detected periodic TLS beacon entropy and anomalous JA3 fingerprint consistent with HIKARI-2021 XMRig/Probing traffic.',
      severity: 'HIGH',
      category: 'Network & Encrypted Traffic',
      affectedAsset: 'tls-egress-proxy-prod',
      environment: 'production',
      detectionSource: 'Encrypted Flow ML Sensor',
      evidence: 'TLS flow telemetry capturing JA3 mismatch and rhythmic 30s encrypted payload bursts.',
      tags: ['HIKARI-2021', 'TLS', 'Encrypted-Traffic', 'Botnet', 'Flow-Anomaly']
    }
  },
  {
    id: 'DS-03',
    name: 'The ADFA Intrusion Detection Datasets (LD, WD, NGIDS)',
    domain: 'Host & Enterprise IDS',
    url: 'https://ojs.unsw.adfa.edu.au/xfiles/pdf/ADFA-IDS-Database%20License-homepage.pdf',
    description: 'System-call and host-level intrusion detection benchmark spanning Linux (ADFA-LD), NetFlow, NGIDS-DS, and Windows DLL/API host traces (ADFA-WD).',
    mlFeatures: ['Linux Syscall N-grams', 'Windows Registry/DLL Calls', 'Host Process Trees'],
    mappedArchetype: 'Windows PE / Kernel API Malware Execution',
    sampleIncident: {
      title: 'Host Syscall Privilege Escalation & Hydra Bruteforce (ADFA-LD/WD)',
      description: 'Host IDS detected anomalous ptrace/execve system-call sequences and unauthorized DLL injection matching ADFA host intrusion signatures.',
      severity: 'CRITICAL',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'linux-app-worker-12',
      environment: 'production',
      detectionSource: 'Host Syscall IDS (ADFA-LD)',
      evidence: 'Auditd trace showing abnormal execve/setuid syscall chain from web-service UID.',
      tags: ['ADFA', 'Syscall', 'Malware', 'Privilege-Escalation', 'Kernel']
    }
  },
  {
    id: 'DS-04',
    name: 'ISOT Botnet and Ransomware Detection Datasets',
    domain: 'Botnet & Ransomware',
    url: 'https://www.uvic.ca/engineering/ece/isot/datasets/botnet-ransomware/index.php',
    description: 'Combined malicious and non-malicious traffic & host telemetry capturing Storm/Waledac botnets and active ransomware encryption behaviors.',
    mlFeatures: ['SMB File Rename Velocity', 'DNS Query Entropy', 'C2 P2P Flow Signatures'],
    mappedArchetype: 'Ransomware Encryption & Lateral Movement',
    sampleIncident: {
      title: 'Ransomware Mass File Encryption & Botnet Callback (ISOT)',
      description: 'Host and network detectors observed high-velocity file entropy spikes and P2P botnet C2 traffic matching ISOT ransomware benchmarks.',
      severity: 'CRITICAL',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'corp-storage-nas-04',
      environment: 'corporate',
      detectionSource: 'ISOT Behavioral ML Engine',
      evidence: 'vssadmin shadow deletion event paired with 900+ SMB write-rename operations/min.',
      tags: ['Ransomware', 'Botnet', 'ISOT', 'SMB', 'Malware']
    }
  },
  {
    id: 'DS-05',
    name: 'UCSD Malicious URLs Dataset',
    domain: 'Phishing & Threat Intel',
    url: 'http://www.sysnet.ucsd.edu/projects/url/#datasets',
    description: 'Large-scale lexical and host-based feature dataset for real-time online ML detection of phishing, spam, and exploit-hosting URLs.',
    mlFeatures: ['URL Lexical Tokens', 'WHOIS Age & ASN Reputation', 'Subdomain Entropy'],
    mappedArchetype: 'Phishing & Account Takeover (ATO)',
    sampleIncident: {
      title: 'Malicious Credential-Harvesting URL Campaign (UCSD Lexical ML)',
      description: 'Email security gateway classified high-entropy lookalike SSO login URLs targeting corporate finance employees.',
      severity: 'HIGH',
      category: 'Identity & Phishing Defense',
      affectedAsset: 'corporate-email-gateway-01',
      environment: 'corporate',
      detectionSource: 'URL Lexical Classifier',
      evidence: 'URL feature score 0.96 (punycode domain registered <24h ago mimicking Okta SSO).',
      tags: ['Phishing', 'Malicious-URL', 'ATO', 'Okta', 'Credential-Harvesting']
    }
  },
  {
    id: 'DS-06',
    name: 'ISOT Cloud IDS (ISOT CID) Dataset',
    domain: 'Cloud & CloudTrail',
    url: 'https://www.uvic.ca/engineering/ece/isot/datasets/cloud-security/index.php',
    description: 'Over 8 TB of multi-layer cloud telemetry collected at VM and hypervisor levels including network traffic, system logs, CPU metrics, and syscalls.',
    mlFeatures: ['Hypervisor Syscall Telemetry', 'VM CPU/Memory Spikes', 'East-West Cloud Traffic'],
    mappedArchetype: 'SSRF & Instance Metadata (IMDSv1) Exposure',
    sampleIncident: {
      title: 'Cloud Hypervisor & VM Lateral Pivot via SSRF Metadata Theft (ISOT CID)',
      description: 'Cloud telemetry flagged anomalous VM outbound connections to metadata IP 169.254.169.254 followed by cross-tenant east-west probing.',
      severity: 'HIGH',
      category: 'Cloud Security',
      affectedAsset: 'cloud-compute-node-us-east-4',
      environment: 'production',
      detectionSource: 'ISOT Cloud IDS Telemetry',
      evidence: 'Hypervisor flow capture showing IMDSv1 token harvest and lateral SSH sweep.',
      tags: ['Cloud-IDS', 'SSRF', 'IMDSv1', 'Hypervisor', 'Cloud-Security']
    }
  },
  {
    id: 'DS-07',
    name: 'Dynamic Malware Analysis Kernel & User-Level Calls',
    domain: 'Malware & PE/Kernel',
    url: 'https://zenodo.org/record/1203289#.YFhIS-axWoh',
    description: 'Kernel driver and Cuckoo Sandbox call traces recorded across 1,000 malicious and 1,000 clean Windows binaries.',
    mlFeatures: ['Kernel IRP Hooks', 'User-Mode API Sequences', 'Process Injection Calls'],
    mappedArchetype: 'Windows PE / Kernel API Malware Execution',
    sampleIncident: {
      title: 'Kernel Driver & User-Level Process Hollowing Detected',
      description: 'Dynamic sandbox hook captured VirtualAllocEx + WriteProcessMemory + NtResumeThread injection chain typical of evasive trojans.',
      severity: 'CRITICAL',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'win-build-agent-09',
      environment: 'corporate',
      detectionSource: 'Kernel Call Monitor',
      evidence: 'Cuckoo/Kernel call graph showing unsigned driver load and lsass memory read.',
      tags: ['Malware', 'Kernel', 'PE-API', 'Process-Injection', 'EDR']
    }
  },
  {
    id: 'DS-08',
    name: 'ARCS Data Sets (Los Alamos National Laboratory)',
    domain: 'Host & Enterprise IDS',
    url: 'https://csr.lanl.gov/data/',
    description: 'Enterprise-scale LANL Unified Host/Network, 58-day Multi-Source Cyber Events, and 708M User-Computer Authentication associations.',
    mlFeatures: ['Kerberos Auth Graphs', 'Lateral Hop Counts', 'Host-User Anomalies'],
    mappedArchetype: 'Insider Threat & Unauthorized Bulk Export',
    sampleIncident: {
      title: 'Anomalous User-Computer Authentication Graph & Bulk Access (LANL ARCS)',
      description: 'UEBA authentication graph flagged a single employee account authenticating to 27 previously untouched finance servers in 8 minutes.',
      severity: 'HIGH',
      category: 'Insider Threat & DLP',
      affectedAsset: 'corp-kerberos-ad-dc01',
      environment: 'corporate',
      detectionSource: 'ARCS Auth Graph Analyzer',
      evidence: '708M-baseline deviation: user touched 27 new hosts and initiated bulk SMB export.',
      tags: ['ARCS', 'Insider-Threat', 'Kerberos', 'Lateral-Movement', 'DLP']
    }
  },
  {
    id: 'DS-09',
    name: 'Stratosphere IPS Datasets (CTU-13 & Aposemat IoT-23)',
    domain: 'Botnet & Ransomware',
    url: 'https://www.stratosphereips.org/datasets-overview',
    description: 'Real malware traffic captures including CTU-13 botnets, Malware Capture Facility, Aposemat IoT-23, and Android Mischief datasets.',
    mlFeatures: ['Periodic Beacon Intervals', 'Conn-State Ratios', 'IoT Telnet/SSH Brute Patterns'],
    mappedArchetype: 'Botnet C2 & Encrypted Flow Anomaly',
    sampleIncident: {
      title: 'IoT & Enterprise Host Botnet C2 Beacon (CTU-13 / IoT-23)',
      description: 'Network behavioral model detected Mirai/Neris-style C2 beaconing and outbound IRC/HTTPS command polling from edge telemetry nodes.',
      severity: 'HIGH',
      category: 'Network & Availability',
      affectedAsset: 'iot-telemetry-gateway-07',
      environment: 'production',
      detectionSource: 'Stratosphere IPS Behavioral Engine',
      evidence: 'Biflow capture matching CTU-13 Scenario-9 C2 periodicity and DGA DNS lookups.',
      tags: ['Botnet', 'CTU-13', 'IoT-23', 'C2', 'DGA']
    }
  },
  {
    id: 'DS-10',
    name: 'Windows Malware Dataset with PE API Calls',
    domain: 'Malware & PE/Kernel',
    url: 'https://github.com/ocatak/malware_api_class',
    description: 'CSV sequences of Windows OS API calls extracted via Cuckoo Sandbox for multi-class malware family classification.',
    mlFeatures: ['PE Import Address Table', 'Win32 API Call Sequences', 'Crypto/File API Frequency'],
    mappedArchetype: 'Windows PE / Kernel API Malware Execution',
    sampleIncident: {
      title: 'Trojan & Spyware PE API Sequence Detected on Corporate Endpoint',
      description: 'Endpoint ML classifier identified CryptEncrypt + RegSetValueEx + InternetOpenUrl API burst matching spyware/ransomware family signatures.',
      severity: 'CRITICAL',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'corp-laptop-hr-114',
      environment: 'corporate',
      detectionSource: 'PE API Sequence Classifier',
      evidence: 'API call log: GetAsyncKeyState, RegCreateKeyEx, CryptGenRandom, HttpSendRequest.',
      tags: ['Malware', 'PE-API', 'Windows', 'Trojan', 'EDR']
    }
  },
  {
    id: 'DS-11',
    name: 'Kaggle Malware Classification Challenge (BIG 2015)',
    domain: 'Malware & PE/Kernel',
    url: 'https://www.kaggle.com/c/malware-classification/overview',
    description: 'Microsoft Malware Classification benchmark (9 malware families) using disassembled binary opcodes and byte n-gram distributions.',
    mlFeatures: ['Binary Byte N-Grams', 'ASM Opcode Histograms', 'Section Entropy'],
    mappedArchetype: 'Windows PE / Kernel API Malware Execution',
    sampleIncident: {
      title: 'Obfuscated Packed Executable Binary Quarantine (BIG 2015)',
      description: 'Static binary scanner flagged high-entropy packed PE executable with Ramnit/Kelihos opcode n-gram signature dropped in temp folder.',
      severity: 'HIGH',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'artifact-scanner-staging-02',
      environment: 'staging',
      detectionSource: 'Static Opcode ML Scanner',
      evidence: 'Section .upx0 entropy 7.92; opcode cosine match 0.94 to packed trojan family.',
      tags: ['Malware', 'Kaggle', 'PE-Binary', 'Obfuscation', 'EDR']
    }
  },
  {
    id: 'DS-12',
    name: 'flaws.cloud Public CloudTrail Logs Dataset',
    domain: 'Cloud & CloudTrail',
    url: 'https://summitroute.com/blog/2020/10/09/public_dataset_of_cloudtrail_logs_from_flaws_cloud/',
    description: 'Real-world AWS CloudTrail audit logs from flaws.cloud capturing IAM enumeration, S3 probing, snapshot leaks, and role assumption attacks.',
    mlFeatures: ['CloudTrail EventName Sequences', 'AccessDenied Spikes', 'STS AssumeRole Chains'],
    mappedArchetype: 'IAM Excessive Permissions & Privilege Escalation',
    sampleIncident: {
      title: 'CloudTrail Automated IAM Enumeration & S3 Discovery (flaws.cloud)',
      description: 'CloudTrail anomaly model detected rapid ListBuckets, GetCallerIdentity, and CreateAccessKey calls from an external credential.',
      severity: 'CRITICAL',
      category: 'Cloud Security & IAM',
      affectedAsset: 'aws-org-prod-iam-controlplane',
      environment: 'production',
      detectionSource: 'CloudTrail Anomaly Engine',
      evidence: 'CloudTrail JSON showing 140 enumeration API calls with AccessDenied bursts prior to sts:AssumeRole.',
      tags: ['CloudTrail', 'IAM', 'flaws.cloud', 'Privilege-Escalation', 'Enumeration']
    }
  },
  {
    id: 'DS-13',
    name: 'MAWILab Internet Backbone Traffic Anomaly Archive',
    domain: 'Network & Traffic',
    url: 'http://www.fukuda-lab.org/mawilab/index.html',
    description: 'Daily labeled Internet backbone packet traces identifying volumetric anomalies, SYN floods, and scanning campaigns via graph-based detector consensus.',
    mlFeatures: ['Backbone Traffic Entropy', 'Graph-Consensus Anomaly Labels', 'AS-Level Flow Spikes'],
    mappedArchetype: 'Volumetric DDoS & API Availability Exhaustion',
    sampleIncident: {
      title: 'Backbone Volumetric SYN/UDP Amplification Spike (MAWILab)',
      description: 'Edge transit monitor detected multi-vector UDP/SYN traffic surge matching MAWILab DDoS taxonomy targeting public ingress.',
      severity: 'HIGH',
      category: 'Network & Availability',
      affectedAsset: 'transit-bgp-edge-router-01',
      environment: 'production',
      detectionSource: 'MAWILab Consensus Detector',
      evidence: 'Packet histogram showing 12x PPS spike on UDP/443 and TCP SYN flags.',
      tags: ['DDoS', 'MAWILab', 'SYN-Flood', 'Availability', 'Network']
    }
  },
  {
    id: 'DS-14',
    name: 'EMBER (Endgame Malware Benchmark for Research)',
    domain: 'Malware & PE/Kernel',
    url: 'https://github.com/elastic/ember',
    description: '2.1M Windows PE file feature vectors (EMBER2017 & EMBER2018) for reproducible LightGBM/XGBoost static malware classification.',
    mlFeatures: ['PE Header & Optional Characteristics', 'String & Byte Histograms', 'Import/Export Hash Vectors'],
    mappedArchetype: 'Windows PE / Kernel API Malware Execution',
    sampleIncident: {
      title: 'Malicious PE Dropper Flagged by EMBER Static Feature Classifier',
      description: 'File upload gateway quarantined an unsigned PE binary scoring 0.98 malicious confidence on EMBER import/section feature vectors.',
      severity: 'HIGH',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'partner-portal-upload-scanner',
      environment: 'production',
      detectionSource: 'EMBER LightGBM Classifier',
      evidence: 'PE feature vector: invalid Authenticode cert, suspicious VirtualProtect imports.',
      tags: ['EMBER', 'Malware', 'PE-API', 'Binary-Upload', 'Static-ML']
    }
  },
  {
    id: 'DS-15',
    name: 'Industrial Control System (ICS) Cyber Attack Datasets',
    domain: 'ICS / SCADA',
    url: 'https://sites.google.com/a/uah.edu/tommy-morris-uah/ics-data-sets',
    description: 'Four benchmark ICS datasets (Power System, Gas Pipeline, Water Storage Tank, New Gas Pipeline) capturing Modbus/DNP3 command injection and spoofing.',
    mlFeatures: ['Modbus/RTU Function Codes', 'PLC Register Deltas', 'Sensor Pressure/Frequency Drift'],
    mappedArchetype: 'ICS / SCADA Industrial Control Attack',
    sampleIncident: {
      title: 'Unauthorized Modbus Command Injection on PLC Control Loop (UAH ICS)',
      description: 'OT/ICS anomaly detector observed out-of-sequence Modbus write-coil commands manipulating simulated substation breaker/valve states.',
      severity: 'CRITICAL',
      category: 'OT / ICS Infrastructure',
      affectedAsset: 'scada-plc-substation-03',
      environment: 'production',
      detectionSource: 'ICS Modbus Behavioral Sensor',
      evidence: 'Modbus function code 0x06 register override from non-engineering HMI IP.',
      tags: ['ICS', 'SCADA', 'Modbus', 'PLC', 'OT-Security']
    }
  },
  {
    id: 'DS-16',
    name: 'Canadian Institute for Cybersecurity (CICIDS / CIC-DDoS)',
    domain: 'Network & Traffic',
    url: 'https://www.unb.ca/cic/datasets/index.html',
    description: 'Widely adopted CICIDS2017/2018 and CIC-DDoS2019 labeled network flow datasets covering Brute Force, SQLi, XSS, DoS, Infiltration, and Botnets.',
    mlFeatures: ['CICFlowMeter 80+ Features', 'Fwd/Bwd Packet Length Stats', 'Flow IAT & Flag Counts'],
    mappedArchetype: 'SQL Injection & Database Extraction',
    sampleIncident: {
      title: 'Web Application SQLi & Brute-Force Flow Burst (CICIDS)',
      description: 'WAF and CICFlowMeter telemetry captured high-rate SQLi / credential brute-force flows targeting public API endpoints.',
      severity: 'CRITICAL',
      category: 'Application & API Security',
      affectedAsset: 'customer-auth-api-prod',
      environment: 'production',
      detectionSource: 'CICFlowMeter ML Gateway',
      evidence: 'HTTP POST bursts carrying UNION SELECT payloads and 401/200 response anomalies.',
      tags: ['CICIDS', 'SQLi', 'OWASP', 'Brute-Force', 'API']
    }
  },
  {
    id: 'DS-17',
    name: 'Netresec Public PCAP Repositories',
    domain: 'Network & Traffic',
    url: 'https://www.netresec.com/index.ashx?page=PcapFiles',
    description: 'Curated full packet capture (FPC) repositories covering CDX exercises, malware traffic, network forensics, SCADA captures, and packet injection.',
    mlFeatures: ['Full Packet Payloads', 'DNS/HTTP Carving Signatures', 'ARP/ICMP Anomaly Traces'],
    mappedArchetype: 'Anomalous Egress & Data Exfiltration',
    sampleIncident: {
      title: 'DNS Tunneling & Cleartext Staging Exfiltration Detected in PCAP',
      description: 'Full packet capture inspection revealed encoded archive chunks exfiltrated via high-frequency TXT DNS queries.',
      severity: 'HIGH',
      category: 'Data Loss Prevention & Network Security',
      affectedAsset: 'core-egress-tap-sensor',
      environment: 'production',
      detectionSource: 'PCAP Deep Packet Forensics',
      evidence: 'Netresec-style PCAP carving exposed 3.2 GB staged transfer over non-standard ports.',
      tags: ['PCAP', 'Exfiltration', 'DNS-Tunneling', 'Forensics', 'Network']
    }
  },
  {
    id: 'DS-18',
    name: 'Shadowbrokers EternalBlue / EternalRomance PCAP Dataset',
    domain: 'Botnet & Ransomware',
    url: 'https://dibbs.ai.arizona.edu/dibbs/shadowbrokers-eternalblue/ShadowbrokersEternalBlue.zip',
    description: 'Real exploit PCAPs capturing EternalBlue (MS17-010) and EternalRomance SMBv1 exploitation against unpatched and patched Windows hosts.',
    mlFeatures: ['SMBv1 Trans2 Request Overflow', 'DoublePulsar Backdoor Ping', 'MS17-010 Exploit Frames'],
    mappedArchetype: 'Ransomware Encryption & Lateral Movement',
    sampleIncident: {
      title: 'SMBv1 EternalBlue (MS17-010) & DoublePulsar Exploit Attempt',
      description: 'Network IPS detected malformed SMBv1 Transaction2 secondary packets attempting kernel pool overflow against legacy Windows server.',
      severity: 'CRITICAL',
      category: 'Endpoint & Malware Defense',
      affectedAsset: 'legacy-win2008-fileserver',
      environment: 'corporate',
      detectionSource: 'Suricata / EternalBlue PCAP Rule',
      evidence: 'PCAP signature match for EternalBlue NT_TRANS exploit and DoublePulsar multiplex ID.',
      tags: ['EternalBlue', 'SMBv1', 'MS17-010', 'Ransomware', 'Shadowbrokers']
    }
  },
  {
    id: 'DS-19',
    name: 'AZSecure Data (Dark Web & Phishing Testbed)',
    domain: 'Phishing & Threat Intel',
    url: 'https://www.azsecure-data.org/',
    description: 'Security research testbed containing underground hacker forum intelligence and large collections of financial, escrow, and phishing websites.',
    mlFeatures: ['Credential Leak Chatter NLP', 'Phishing DOM Similarity', 'Brand Impersonation Signals'],
    mappedArchetype: 'Phishing & Account Takeover (ATO)',
    sampleIncident: {
      title: 'Dark Web Credential Dump & Lookalike Financial Phishing Kit',
      description: 'Threat intelligence monitor flagged leaked corporate email credentials paired with active cloned login portal matching AZSecure phishing taxonomy.',
      severity: 'HIGH',
      category: 'Identity & Phishing Defense',
      affectedAsset: 'brand-sso-portal-external',
      environment: 'production',
      detectionSource: 'AZSecure Threat Intel Feed',
      evidence: 'DOM hash match against cloned corporate SSO login kit + leaked credential pairs.',
      tags: ['AZSecure', 'Phishing', 'Dark-Web', 'Credential-Exposure', 'ATO']
    }
  },
  {
    id: 'DS-20',
    name: 'Secrepo Security Data Repository',
    domain: 'Host & Enterprise IDS',
    url: 'http://www.secrepo.com/',
    description: 'Curated multi-format security logs (web access, auth, Zeek/Bro, honeypot, malware samples) for cross-domain anomaly detection.',
    mlFeatures: ['Zeek Conn/HTTP Logs', 'SSH Brute-Force Honeypot Telemetry', 'Web Log Scan Signatures'],
    mappedArchetype: 'Supply Chain & Malicious Dependency Compromise',
    sampleIncident: {
      title: 'Zeek Log Anomaly: Compromised Build Server Outbound C2 Beacon',
      description: 'Zeek connection and HTTP log correlation flagged anomalous outbound POST requests from CI artifact host to uncategorized ASN.',
      severity: 'HIGH',
      category: 'Supply Chain & CI/CD',
      affectedAsset: 'ci-artifact-publisher-02',
      environment: 'production',
      detectionSource: 'Zeek / Secrepo Log Correlator',
      evidence: 'Zeek http.log capturing encoded environment variable exfiltration post-build.',
      tags: ['Secrepo', 'Zeek', 'Supply-Chain', 'CI/CD', 'Exfiltration']
    }
  },
  {
    id: 'DS-21',
    name: 'EuRePoC Global & Dyadic Cyber Incidents Dataset v1.3 (Zenodo 14965395)',
    domain: 'State-Sponsored & EuRePoC',
    url: 'https://doi.org/10.5281/zenodo.14965395',
    description: 'European Repository of Cyber Incidents v1.3 (3,414 global + 4,296 dyadic records, 2000–2024) covering Ransomware & Double Extortion, Wipers, Supply-Chain, Hack-and-Leak, and DDoS/Defacement with MITRE ATT&CK and Weighted Intensity scores.',
    mlFeatures: ['EuRePoC Operation Type', 'MITRE Initial Access & Impact', 'Weighted Intensity (WInt 1–15)'],
    mappedArchetype: 'Destructive Wiper & Prolonged System Outage',
    sampleIncident: {
      title: 'Critical Broadband Management-Plane Wiper Outage (EuRePoC Style)',
      description: 'Destructive ELF wiper distributed via exposed remote management VPN overwrote flash partitions on thousands of edge terminals causing multi-day service disruption.',
      severity: 'CRITICAL',
      category: 'Critical Infrastructure & Availability',
      affectedAsset: 'broadband-management-gateway-eu',
      environment: 'production',
      detectionSource: 'EuRePoC Threat Intel & OT Telemetry',
      evidence: 'External Remote Services pivot followed by T1561 Disk Wipe payload across edge management fleet.',
      tags: ['EuRePoC', 'Wiper', 'Disk-Wipe', 'Disruption', 'Critical-Infrastructure']
    }
  },
  {
    id: 'DS-22',
    name: 'Comprehensive Cyber Attack & Solution Dataset (14,133 Scenarios)',
    domain: 'Host & Enterprise IDS',
    url: 'https://github.com/hindsight-secops/attack-solution-corpus',
    description: 'Multi-class corpus of 14,133 structured cyber attack scenarios across 63 categories including AI/ML LLM exploits, kernel privilege escalation, supply-chain attacks, and ICS/SCADA with MITRE techniques, detections, and verified solutions.',
    mlFeatures: ['Averaged Perceptron TF-IDF Bigrams', 'MITRE Technique Vectors', 'Verified Detection & Solution Playbooks'],
    mappedArchetype: 'AI / LLM Prompt Injection & Model Data Leakage',
    sampleIncident: {
      title: 'Indirect Prompt Injection Hijacking Enterprise RAG AI Agent Tools',
      description: 'Malicious hidden instructions embedded inside an ingested PDF document hijacked an enterprise RAG LLM agent to invoke internal API tools and exfiltrate vector store secrets.',
      severity: 'CRITICAL',
      category: 'AI / LLM Security',
      affectedAsset: 'enterprise-rag-copilot-agent',
      environment: 'production',
      detectionSource: 'AI Prompt Guardrail Proxy',
      evidence: 'Agent tool-call trace invoking unauthorized outbound webhook triggered by poisoned RAG embedding chunk.',
      tags: ['AI/ML', 'LLM', 'Prompt-Injection', 'RAG', 'Agent-Security']
    }
  }
];
