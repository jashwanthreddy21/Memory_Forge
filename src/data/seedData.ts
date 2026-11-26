import {
  Incident,
  HindsightMemory,
  Finding,
  SecurityControl,
  RemediationItem,
  EvidenceRecord,
  TimelineEvent,
  PostMortem
} from '../types';

export const INITIAL_CONTROLS: SecurityControl[] = [
  {
    id: 'ctrl-ac',
    code: 'AC-01',
    name: 'Access Control',
    category: 'Identity & Access',
    description: 'Enforce principle of least privilege, public exposure prevention, and scoped role assignments.',
    frameworks: ['SOC 2 CC6.1', 'ISO 27001 A.9.1', 'NIST CSF PR.AC-1'],
    totalFindings: 8,
    resolvedFindings: 5,
    inProgressFindings: 2,
    openFindings: 1,
    evidenceCount: 23,
    lastOccurrence: '2026-09-24',
    healthStatus: 'CRITICAL_DRIFT',
    relatedIncidentIds: ['INC-1007', 'INC-1024', 'INC-1038', 'INC-1041', 'INC-1044', 'INC-1049', 'INC-1052', 'INC-1055']
  },
  {
    id: 'ctrl-iam',
    code: 'IAM-02',
    name: 'Identity Management',
    category: 'Identity & Access',
    description: 'Multi-factor authentication, key rotation, and automated credential expiration for human & service identities.',
    frameworks: ['SOC 2 CC6.2', 'ISO 27001 A.9.2', 'NIST CSF PR.AC-3'],
    totalFindings: 4,
    resolvedFindings: 3,
    inProgressFindings: 1,
    openFindings: 0,
    evidenceCount: 14,
    lastOccurrence: '2026-08-11',
    healthStatus: 'HEALTHY',
    relatedIncidentIds: ['INC-1007', 'INC-1021']
  },
  {
    id: 'ctrl-log',
    code: 'LOG-03',
    name: 'Logging & Monitoring',
    category: 'Detection & Response',
    description: 'Centralized audit logging across cloud control planes, immutable storage, and near-real-time alerting.',
    frameworks: ['SOC 2 CC7.2', 'ISO 27001 A.12.4', 'NIST CSF DE.AE-1'],
    totalFindings: 5,
    resolvedFindings: 4,
    inProgressFindings: 1,
    openFindings: 0,
    evidenceCount: 19,
    lastOccurrence: '2026-07-29',
    healthStatus: 'HEALTHY',
    relatedIncidentIds: ['INC-1030', 'INC-1035']
  },
  {
    id: 'ctrl-dp',
    code: 'DP-04',
    name: 'Data Protection',
    category: 'Data Security',
    description: 'Encryption at rest and in transit, customer-managed keys, automated bucket block public access baseline.',
    frameworks: ['SOC 2 CC6.6', 'ISO 27001 A.10.1', 'NIST CSF PR.DS-1'],
    totalFindings: 6,
    resolvedFindings: 4,
    inProgressFindings: 2,
    openFindings: 0,
    evidenceCount: 17,
    lastOccurrence: '2026-09-18',
    healthStatus: 'NEEDS_ATTENTION',
    relatedIncidentIds: ['INC-1015', 'INC-1024', 'INC-1038']
  },
  {
    id: 'ctrl-vm',
    code: 'VM-05',
    name: 'Vulnerability Management',
    category: 'Threat & Vulnerability',
    description: 'Continuous container, host, and dependency scanning with SLA-driven patch automation.',
    frameworks: ['SOC 2 CC7.1', 'ISO 27001 A.12.6', 'NIST CSF PR.IP-12'],
    totalFindings: 7,
    resolvedFindings: 6,
    inProgressFindings: 1,
    openFindings: 0,
    evidenceCount: 28,
    lastOccurrence: '2026-08-04',
    healthStatus: 'HEALTHY',
    relatedIncidentIds: ['INC-1012', 'INC-1028']
  },
  {
    id: 'ctrl-ir',
    code: 'IR-06',
    name: 'Incident Response',
    category: 'Response & Recovery',
    description: 'Tested playbook execution, automated containment, forensic snapshot retention, and post-mortem review.',
    frameworks: ['SOC 2 CC7.3', 'ISO 27001 A.16.1', 'NIST CSF RS.RP-1'],
    totalFindings: 3,
    resolvedFindings: 3,
    inProgressFindings: 0,
    openFindings: 0,
    evidenceCount: 31,
    lastOccurrence: '2026-09-02',
    healthStatus: 'HEALTHY',
    relatedIncidentIds: ['INC-1024', 'INC-1030']
  },
  {
    id: 'ctrl-cm',
    code: 'CM-07',
    name: 'Configuration Management',
    category: 'Governance & Infrastructure',
    description: 'Infrastructure as Code drift detection, automated policy-as-code guardrails, and change authorization.',
    frameworks: ['SOC 2 CC6.8', 'ISO 27001 A.12.1', 'NIST CSF PR.IP-1'],
    totalFindings: 5,
    resolvedFindings: 3,
    inProgressFindings: 1,
    openFindings: 1,
    evidenceCount: 16,
    lastOccurrence: '2026-09-22',
    healthStatus: 'NEEDS_ATTENTION',
    relatedIncidentIds: ['INC-1024', 'INC-1038']
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-1007',
    title: 'Excessive IAM Permissions on Deployment Pipeline',
    description: 'CI/CD runner service account discovered with wildcard Administrative access on production cloud assets.',
    severity: 'HIGH',
    category: 'Cloud Security',
    affectedAsset: 'cicd-deploy-runner-sa',
    environment: 'production',
    detectionSource: 'Cloud Security Scanner',
    detectedAt: '2026-01-14T09:30:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'IAM policy JSON export and audit log anomaly report.',
    tags: ['IAM', 'CI/CD', 'Least-Privilege', 'Production'],
    investigationId: 'INV-1007',
    memoryCommitted: true,
    recalledMemoryIds: []
  },
  {
    id: 'INC-1015',
    title: 'Public Database Exposure via Security Group Ingress',
    description: 'PostgreSQL read-replica security group was modified to allow 0.0.0.0/0 on port 5432 during staging debug session.',
    severity: 'CRITICAL',
    category: 'Infrastructure',
    affectedAsset: 'prod-replica-pg-01',
    environment: 'production',
    detectionSource: 'Network Flow Monitor',
    detectedAt: '2026-02-02T14:15:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'VPC Flow logs and Terraform state drift delta.',
    tags: ['Network', 'PostgreSQL', 'Security-Group', 'Public-IP'],
    investigationId: 'INV-1015',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1007']
  },
  {
    id: 'INC-1024',
    title: 'Public Cloud Storage Exposure',
    description: 'A production storage bucket was discovered with public read access. Cloud storage scanner flagged unauthenticated GET access.',
    severity: 'HIGH',
    category: 'Cloud Security',
    affectedAsset: 'customer-data-bucket',
    environment: 'production',
    detectionSource: 'Cloud Security Scanner',
    detectedAt: '2026-02-18T11:45:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'Configuration scan detected public read access. HTTP 200 returned on unauthenticated objects.',
    tags: ['Cloud Storage', 'Access Policy', 'S3/GCS', 'Public Access'],
    investigationId: 'INV-1024',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1007', 'MEM-1015']
  },
  {
    id: 'INC-1030',
    title: 'Missing Security Audit Logging on Storage Events',
    description: 'Audit revealed data-level read/write telemetry was deactivated on newly provisioned cloud storage buckets.',
    severity: 'MEDIUM',
    category: 'Governance & Auditing',
    affectedAsset: 'analytics-lake-us-east',
    environment: 'production',
    detectionSource: 'Compliance Conformance Engine',
    detectedAt: '2026-03-10T16:20:00Z',
    assignedAnalyst: 'Elena Rostov, Compliance Analyst',
    status: 'RESOLVED',
    evidence: 'API event stream verified 0 audit records emitted over 48-hour window.',
    tags: ['Audit', 'Logging', 'CloudTrail', 'Storage'],
    investigationId: 'INV-1030',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1024']
  },
  {
    id: 'INC-1038',
    title: 'Public Cloud Storage Exposure on Customer Reports',
    description: 'A production storage bucket "customer-reports-bucket" was discovered with public read access enabled after deployment script execution.',
    severity: 'HIGH',
    category: 'Cloud Security',
    affectedAsset: 'customer-reports-bucket',
    environment: 'production',
    detectionSource: 'Cloud Security Scanner',
    detectedAt: '2026-09-28T21:10:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'OPEN',
    evidence: 'Automated policy validator flagged AllUsers read permission on bucket root ACL.',
    tags: ['Cloud Storage', 'Public Exposure', 'IAM Policy', 'Production'],
    investigationId: 'INV-1038',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1024', 'MEM-1007', 'MEM-1015']
  },
  {
    id: 'INC-1042',
    title: 'Unrestricted Kubernetes API Server Ingress in Production EKS',
    description: 'EKS cluster control-plane endpoint public access was unexpectedly enabled without CIDR restrictions following an automated cluster upgrade script.',
    severity: 'CRITICAL',
    category: 'Kubernetes & Container Security',
    affectedAsset: 'k8s-prod-cluster-controlplane',
    environment: 'production',
    detectionSource: 'Cloud Security Scanner',
    detectedAt: '2026-10-02T13:40:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'INVESTIGATING',
    evidence: 'AWS CloudTrail Event: UpdateClusterConfig with endpointPublicAccess=true and publicAccessCidrs=["0.0.0.0/0"].',
    tags: ['Kubernetes', 'EKS', 'API-Security', 'Public-Access', 'Cluster-Upgrade'],
    investigationId: 'INV-1042',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1015', 'MEM-1007']
  },
  {
    id: 'INC-1045',
    title: 'Hardcoded API Secret in Public GitHub Repository Commit',
    description: 'GitGuardian secret detection triggered on commit to public mirror repository containing live Stripe production API secret key and AWS KMS HMAC token.',
    severity: 'CRITICAL',
    category: 'Secrets Management & CI/CD',
    affectedAsset: 'stripe-billing-webhook-service',
    environment: 'production',
    detectionSource: 'Secret Detection Engine',
    detectedAt: '2026-10-05T08:15:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'OPEN',
    evidence: 'Secret scanning alert #8412; GitHub commit SHA a79b2f with active production key entropy match.',
    tags: ['Secret-Leak', 'Git', 'API-Key', 'Credential-Exposure', 'Production'],
    investigationId: 'INV-1045',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1007']
  },
  {
    id: 'INC-1048',
    title: 'Anomalous Cross-Region Egress Spike on Customer Document Store',
    description: 'GuardDuty flagged exfiltration behavior: 42 GB of encrypted customer PDF documents downloaded within 12 minutes to an unrecognized IP range via compromised session token.',
    severity: 'HIGH',
    category: 'Data Loss Prevention & Network Security',
    affectedAsset: 'doc-archive-bucket-us-west-2',
    environment: 'production',
    detectionSource: 'GuardDuty Anomaly Detector',
    detectedAt: '2026-10-07T19:25:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'INVESTIGATING',
    evidence: 'VPC Flow Logs, S3 Server Access Logs, and GuardDuty Finding ID: UnauthorizedAccess:S3/MaliciousIPCaller.',
    tags: ['Data-Exfiltration', 'GuardDuty', 'S3', 'Egress-Anomaly', 'Session-Hijack'],
    investigationId: 'INV-1048',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1024', 'MEM-1030']
  },
  {
    id: 'INC-1051',
    title: 'Privilege Escalation via Lambda IAM Role PassRole Misconfiguration',
    description: 'Security scanner identified that the invoice generator Lambda execution role contains iam:PassRole without resource boundary constraints, allowing escalation to AdministratorAccess.',
    severity: 'HIGH',
    category: 'Cloud Security & IAM',
    affectedAsset: 'invoice-generator-lambda-execution-role',
    environment: 'staging',
    detectionSource: 'IAM Access Analyzer',
    detectedAt: '2026-10-08T11:05:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'REMEDIATION_PENDING',
    evidence: 'IAM Access Analyzer evaluation report showing role passability to EC2 and Lambda resources.',
    tags: ['IAM', 'Lambda', 'Privilege-Escalation', 'PassRole', 'Least-Privilege'],
    investigationId: 'INV-1051',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1007']
  },
  {
    id: 'INC-1055',
    title: 'TLS 1.0/1.1 Deprecation Non-Compliance on Payment Gateway Load Balancer',
    description: 'Annual PCI-DSS external vulnerability scan failed due to ALB security policy ELBSecurityPolicy-2016-08 still accepting legacy TLS 1.0 and 1.1 handshake ciphers.',
    severity: 'MEDIUM',
    category: 'Compliance & Cryptography',
    affectedAsset: 'pay-alb-prod-external',
    environment: 'production',
    detectionSource: 'Compliance Conformance Engine',
    detectedAt: '2026-10-09T14:50:00Z',
    assignedAnalyst: 'Elena Rostov, Compliance Analyst',
    status: 'OPEN',
    evidence: 'Qualys SSL Labs scan grading report (B rating) highlighting deprecated CBC cipher suites.',
    tags: ['PCI-DSS', 'TLS', 'ALB', 'Cryptography', 'Compliance'],
    investigationId: 'INV-1055',
    memoryCommitted: false,
    recalledMemoryIds: ['MEM-1015']
  },
  {
    id: 'INC-1060',
    title: 'Ransomware Lateral Movement & SMB File Encryption Activity',
    description: 'EDR telemetry detected rapid SMB share enumeration, vssadmin shadow copy deletion, and mass file-extension mutation (.locked) originating from a compromised corporate workstation.',
    severity: 'CRITICAL',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'corp-fileshare-nas-01',
    environment: 'corporate',
    detectionSource: 'CrowdStrike Falcon EDR',
    detectedAt: '2026-10-10T06:40:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'EDR process tree showing vssadmin delete shadows /all /quiet followed by high-entropy SMB writes across 14 hosts.',
    tags: ['Ransomware', 'Lateral-Movement', 'SMB', 'EDR', 'Malware'],
    investigationId: 'INV-1060',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1060']
  },
  {
    id: 'INC-1063',
    title: 'Adversary-in-the-Middle Phishing & SSO Account Takeover',
    description: 'Impossible travel alert triggered after corporate finance executive authenticated via an AiTM phishing proxy, resulting in stolen Okta session cookie replay and unauthorized OAuth app grant.',
    severity: 'HIGH',
    category: 'Identity & Phishing Defense',
    affectedAsset: 'okta-sso-finance-exec',
    environment: 'corporate',
    detectionSource: 'Okta Identity Threat Protection',
    detectedAt: '2026-10-11T10:15:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'SSO session logs showing token replay from residential ASN within 40 seconds of phishing link click.',
    tags: ['Phishing', 'ATO', 'MFA-Bypass', 'Okta', 'OAuth', 'Session-Cookie'],
    investigationId: 'INV-1063',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1063']
  },
  {
    id: 'INC-1067',
    title: 'SQL Injection Exploitation Attempt on Customer Order API',
    description: 'WAF and APM telemetry captured automated UNION SELECT SQL injection payloads bypassing unparameterized search filters on the customer order history endpoint.',
    severity: 'CRITICAL',
    category: 'Application & API Security',
    affectedAsset: 'orders-api-v2-gateway',
    environment: 'production',
    detectionSource: 'Cloudflare WAF & Datadog APM',
    detectedAt: '2026-10-12T15:20:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'WAF rule match for UNION ALL SELECT schema_name FROM information_schema.schemata with HTTP 200 anomaly.',
    tags: ['SQLi', 'SQL-Injection', 'OWASP', 'API', 'WAF', 'Database'],
    investigationId: 'INV-1067',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1067']
  },
  {
    id: 'INC-1071',
    title: 'Volumetric HTTP/2 Flood DDoS Exhausting Checkout API',
    description: 'Botnet traffic exceeding 480,000 RPS saturated edge load balancers and exhausted backend connection pools, causing 503 latency spikes across public checkout endpoints.',
    severity: 'HIGH',
    category: 'Network & Availability',
    affectedAsset: 'edge-checkout-ingress-lb',
    environment: 'production',
    detectionSource: 'Edge Telemetry & Rate Limiter',
    detectedAt: '2026-10-13T18:05:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'Edge access logs showing 94% traffic surge from 18,000 residential proxy IPs targeting /api/v1/checkout.',
    tags: ['DDoS', 'Availability', 'Rate-Limit', 'Botnet', 'HTTP/2'],
    investigationId: 'INV-1071',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1071']
  },
  {
    id: 'INC-1075',
    title: 'Malicious Typosquatted npm Package in CI/CD Build Pipeline',
    description: 'Software composition analysis flagged a postinstall script inside a compromised transitive dependency exfiltrating CI environment variables via outbound DNS tunneling.',
    severity: 'CRITICAL',
    category: 'Supply Chain & CI/CD',
    affectedAsset: 'web-checkout-build-pipeline',
    environment: 'production',
    detectionSource: 'SBOM & Dependency Scanner',
    detectedAt: '2026-10-14T09:50:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'Build sandbox egress capture revealing DNS TXT query containing base64-encoded NPM_TOKEN and AWS credentials.',
    tags: ['Supply-Chain', 'npm', 'Dependency', 'SBOM', 'CI/CD', 'Backdoor'],
    investigationId: 'INV-1075',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1075']
  },
  {
    id: 'INC-1079',
    title: 'Dangling CNAME Subdomain Takeover on Legacy Marketing Portal',
    description: 'External attack surface monitor detected promo.company.io resolving via Route53 CNAME to an unclaimed CloudFront distribution, permitting third-party content spoofing and cookie theft.',
    severity: 'MEDIUM',
    category: 'DNS & Perimeter Security',
    affectedAsset: 'promo.company.io (Route53 CNAME)',
    environment: 'production',
    detectionSource: 'External Attack Surface Monitor',
    detectedAt: '2026-10-15T12:10:00Z',
    assignedAnalyst: 'Elena Rostov, Compliance Analyst',
    status: 'RESOLVED',
    evidence: 'DNS dig output showing CNAME pointing to decommissioned distribution returning NoSuchDistribution.',
    tags: ['DNS', 'Subdomain-Takeover', 'CNAME', 'Route53', 'Perimeter'],
    investigationId: 'INV-1079',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1079']
  },
  {
    id: 'INC-1083',
    title: 'Insider Threat Unauthorized Bulk CRM Customer List Export',
    description: 'DLP policy alerted on bulk CSV export of 68,000 enterprise customer contacts and pricing sheets from Salesforce by an employee scheduled for offboarding.',
    severity: 'HIGH',
    category: 'Insider Threat & DLP',
    affectedAsset: 'salesforce-enterprise-crm',
    environment: 'corporate',
    detectionSource: 'Enterprise DLP & UEBA Engine',
    detectedAt: '2026-10-16T17:30:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'Salesforce Event Monitoring log capturing 14 consecutive report exports uploaded to personal cloud drive.',
    tags: ['Insider-Threat', 'DLP', 'Bulk-Export', 'CRM', 'Offboarding'],
    investigationId: 'INV-1083',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1083']
  },
  {
    id: 'INC-1087',
    title: 'Server-Side Request Forgery (SSRF) Accessing EC2 IMDSv1 Credentials',
    description: 'Application proxy endpoint allowed unvalidated URL fetching of 169.254.169.254/latest/meta-data, exposing temporary IAM instance role credentials.',
    severity: 'HIGH',
    category: 'Application & Cloud Security',
    affectedAsset: 'pdf-renderer-ec2-cluster',
    environment: 'production',
    detectionSource: 'Runtime Application Security (RASP)',
    detectedAt: '2026-10-17T14:00:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'HTTP proxy access log showing 200 OK response from link-local metadata endpoint 169.254.169.254.',
    tags: ['SSRF', 'IMDSv1', 'Metadata', 'EC2', 'IAM-Credentials'],
    investigationId: 'INV-1087',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1087']
  },
  {
    id: 'INC-1096',
    title: 'Malicious Credential-Harvesting URL Campaign (UCSD / AZSecure)',
    description: 'Real-time URL lexical classifier detected high-entropy lookalike SSO domains targeting corporate finance staff via spear-phishing emails.',
    severity: 'HIGH',
    category: 'Identity & Phishing Defense',
    affectedAsset: 'corporate-email-gateway-01',
    environment: 'corporate',
    detectionSource: 'UCSD URL Lexical ML Engine',
    detectedAt: '2026-10-18T09:15:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'Lexical score 0.97 on punycode lookalike domain registered <18h ago with cloned SSO DOM.',
    tags: ['Malicious-URL', 'Phishing', 'UCSD', 'AZSecure', 'Credential-Harvesting'],
    investigationId: 'INV-1096',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1096']
  },
  {
    id: 'INC-1098',
    title: 'IoT & Host Botnet C2 Beacon Activity (CTU-13 / IoT-23)',
    description: 'Stratosphere behavioral traffic model flagged periodic C2 beaconing and DGA DNS queries originating from edge telemetry gateways.',
    severity: 'HIGH',
    category: 'Network & Availability',
    affectedAsset: 'iot-telemetry-gateway-07',
    environment: 'production',
    detectionSource: 'Stratosphere IPS Behavioral Engine',
    detectedAt: '2026-10-19T11:30:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'Biflow intervals matching CTU-13 botnet periodicities and 420 NXDOMAIN DGA queries.',
    tags: ['Botnet', 'CTU-13', 'IoT-23', 'C2', 'DGA', 'Beacon'],
    investigationId: 'INV-1098',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1098']
  },
  {
    id: 'INC-1102',
    title: 'SMBv1 EternalBlue (MS17-010) & DoublePulsar Exploit Attempt',
    description: 'Network IPS intercepted malformed SMBv1 Transaction2 packets matching Shadowbrokers EternalBlue exploit frames targeting legacy file servers.',
    severity: 'CRITICAL',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'legacy-win2008-fileserver',
    environment: 'corporate',
    detectionSource: 'Suricata EternalBlue PCAP Sensor',
    detectedAt: '2026-10-20T14:45:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'PCAP signature match for EternalBlue NT_TRANS heap spray and DoublePulsar ping.',
    tags: ['EternalBlue', 'SMBv1', 'MS17-010', 'Shadowbrokers', 'Ransomware'],
    investigationId: 'INV-1102',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1102']
  },
  {
    id: 'INC-1105',
    title: 'ICS / SCADA Unauthorized Modbus Coil Write Injection (UAH ICS)',
    description: 'OT/ICS behavioral monitor detected unauthorized Modbus function code 0x06 register writes attempting to alter substation relay setpoints.',
    severity: 'CRITICAL',
    category: 'OT / ICS Infrastructure',
    affectedAsset: 'scada-plc-substation-03',
    environment: 'production',
    detectionSource: 'ICS Modbus Behavioral Sensor',
    detectedAt: '2026-10-21T07:20:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'Modbus/TCP packet capture showing unauthenticated coil override from non-HMI subnet.',
    tags: ['ICS', 'SCADA', 'Modbus', 'PLC', 'OT-Security', 'Power-System'],
    investigationId: 'INV-1105',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1105']
  },
  {
    id: 'INC-1108',
    title: 'Windows PE Binary & Kernel Process Hollowing (EMBER / PE-API)',
    description: 'Static EMBER classifier and kernel call driver quarantined an unsigned Windows PE dropper executing VirtualAllocEx process hollowing.',
    severity: 'CRITICAL',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'win-build-agent-09',
    environment: 'corporate',
    detectionSource: 'EMBER & Kernel Call Classifier',
    detectedAt: '2026-10-22T16:10:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'EMBER score 0.98 + Cuckoo/Kernel API sequence: VirtualAllocEx -> WriteProcessMemory -> NtResumeThread.',
    tags: ['EMBER', 'PE-API', 'Kernel', 'Malware', 'ADFA', 'Process-Injection'],
    investigationId: 'INV-1108',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1108']
  },
  {
    id: 'INC-1112',
    title: 'Encrypted TLS Attack Flow & JA3 Tunneling Anomaly (HIKARI-2021)',
    description: 'Encrypted network flow ML detected anomalous TLS handshake JA3 fingerprints and rhythmic exfiltration bursts without payload visibility.',
    severity: 'HIGH',
    category: 'Network & Encrypted Traffic',
    affectedAsset: 'tls-egress-proxy-prod',
    environment: 'production',
    detectionSource: 'HIKARI-2021 Flow Classifier',
    detectedAt: '2026-10-23T12:00:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'Encrypted flow telemetry matching HIKARI-2021 probing/crypto-miner TLS metadata.',
    tags: ['HIKARI-2021', 'TLS', 'JA3', 'Encrypted-Traffic', 'Flow-Anomaly'],
    investigationId: 'INV-1112',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1112']
  },
  {
    id: 'INC-1115',
    title: 'CloudTrail Multi-Account IAM Enumeration & Snapshot Discovery (flaws.cloud)',
    description: 'CloudTrail anomaly detector identified automated ListBuckets, GetCallerIdentity, and DescribeSnapshots probing from a leaked IAM key.',
    severity: 'HIGH',
    category: 'Cloud Security & IAM',
    affectedAsset: 'aws-org-prod-iam-controlplane',
    environment: 'production',
    detectionSource: 'flaws.cloud CloudTrail ML Detector',
    detectedAt: '2026-10-24T19:40:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'CloudTrail log capturing 140 enumeration calls with AccessDenied spikes prior to sts:AssumeRole.',
    tags: ['CloudTrail', 'flaws.cloud', 'IAM', 'Enumeration', 'Cloud-Security'],
    investigationId: 'INV-1115',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1115']
  },
  {
    id: 'INC-1254',
    title: 'SolarWinds Orion Supply-Chain Trojan Espionage (EuRePoC #1254)',
    description: 'State-sponsored threat actor (APT29) compromised signed SolarWinds Orion build updates with SUNBURST backdoor, establishing covert C2 and forging SAML identity tokens across critical IT & government networks (EuRePoC v1.3 #1254, WInt 4).',
    severity: 'CRITICAL',
    category: 'Supply Chain & CI/CD',
    affectedAsset: 'solarwinds-orion-build-server',
    environment: 'production',
    detectionSource: 'EuRePoC Threat Intel & Build Provenance Telemetry',
    detectedAt: '2026-10-25T08:15:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'EuRePoC #1254 telemetry: signed Orion binary hash mismatch, SUNBURST DGA DNS beacon, and SAML Golden SAML forging trace.',
    tags: ['EuRePoC', 'Supply-Chain', 'APT29', 'SolarWinds', 'SUNBURST', 'Data-Theft', 'Hijacking'],
    investigationId: 'INV-1254',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1254']
  },
  {
    id: 'INC-1319',
    title: 'Change Healthcare BlackCat/ALPHV Ransomware & Double Extortion (EuRePoC #3196)',
    description: 'BlackCat (ALPHV) ransomware group exploited Citrix portal credentials lacking MFA to encrypt healthcare billing systems, disrupt nationwide pharmacy claims, and extort 6 TB of sensitive PII/PHI (EuRePoC v1.3 #3196, Score 13).',
    severity: 'CRITICAL',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'healthcare-claims-citrix-gateway',
    environment: 'production',
    detectionSource: 'EuRePoC Critical Infra Ransomware Feed',
    detectedAt: '2026-10-26T09:30:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'EuRePoC #3196 record: BlackCat double-extortion staging, zero-day/Citrix entry, T1486 mass encryption, and HIPAA PHI exposure alert.',
    tags: ['EuRePoC', 'Ransomware', 'Double-Extortion', 'Doxing', 'BlackCat', 'Critical-Infrastructure', 'Zero-Day'],
    investigationId: 'INV-1319',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1319']
  },
  {
    id: 'INC-1514',
    title: 'Viasat KA-SAT Satellite Broadband AcidRain Wiper Disruption (EuRePoC #1514)',
    description: 'Destructive AcidRain wiper malware pushed over misconfigured VPN/satellite management plane permanently overwrote flash memory on thousands of modems, disrupting broadband & wind-turbine telemetry across Europe (EuRePoC v1.3 #1514, Disk Wipe).',
    severity: 'CRITICAL',
    category: 'Critical Infrastructure & Availability',
    affectedAsset: 'ka-sat-modem-management-plane',
    environment: 'production',
    detectionSource: 'EuRePoC Satellite/OT Disruption Sensor',
    detectedAt: '2026-10-27T05:45:00Z',
    assignedAnalyst: 'Devin Zhao, Principal Cloud Security Architect',
    status: 'RESOLVED',
    evidence: 'EuRePoC #1514 trace: External Remote Services pivot -> AcidRain ELF flash/MBR wiper T1561 affecting 7 European countries.',
    tags: ['EuRePoC', 'Wiper', 'AcidRain', 'Disk-Wipe', 'Satellite', 'Disruption', 'Critical-Infrastructure'],
    investigationId: 'INV-1514',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1514']
  },
  {
    id: 'INC-1234',
    title: 'Play Ransomware Double Extortion on Software Supplier & Gov (EuRePoC #2346)',
    description: 'Play ransomware actors breached software supplier Xplain via unpatched external services, encrypting operational servers and exfiltrating 907 GB of government, police, and transportation records onto dark web leak portals (EuRePoC v1.3 #2346, Score 14).',
    severity: 'CRITICAL',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'xplain-gov-vendor-fileshare',
    environment: 'production',
    detectionSource: 'EuRePoC Double-Extortion Dark Web Monitor',
    detectedAt: '2026-10-28T11:20:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'EuRePoC #2346 dossier: 907 GB data theft & doxing archive + Play ransomware encryption & federal supplier outage.',
    tags: ['EuRePoC', 'Ransomware', 'Play-Ransomware', 'Supply-Chain', 'Doxing', 'Double-Extortion'],
    investigationId: 'INV-1234',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1234']
  },
  {
    id: 'INC-1392',
    title: 'OilRig (APT34) Kernel Privilege Escalation CVE-2024-30088 Espionage (EuRePoC #3924)',
    description: 'Iran-linked APT34 (OilRig) exploited public-facing web applications and Windows Kernel race condition CVE-2024-30088 to elevate to SYSTEM and exfiltrate confidential government ministry communications via custom malware (EuRePoC v1.3 #3924).',
    severity: 'HIGH',
    category: 'Endpoint & Malware Defense',
    affectedAsset: 'ministry-exchange-web-server-01',
    environment: 'production',
    detectionSource: 'EDR Kernel ETW & EuRePoC APT Tracker',
    detectedAt: '2026-10-29T13:10:00Z',
    assignedAnalyst: 'Marcus Vance, Senior Security Engineer',
    status: 'RESOLVED',
    evidence: 'EuRePoC #3924 telemetry: CVE-2024-30088 kernel token overwrite (T1068) + OilRig covert HTTPS/DNS exfiltration.',
    tags: ['EuRePoC', 'APT34', 'OilRig', 'CVE-2024-30088', 'Kernel', 'Espionage', 'Data-Exfiltration'],
    investigationId: 'INV-1392',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1392']
  },
  {
    id: 'INC-1937',
    title: 'Data Centre Customer Portal Compromise & Hack-and-Leak (EuRePoC Dyadic #1937)',
    description: 'Threat actor breached cloud data centre customer support portal, harvesting account data and leaking sensitive tenant access records on public forums (EuRePoC Dyadic #1937, Hack and leak).',
    severity: 'HIGH',
    category: 'Data Loss Prevention & Network Security',
    affectedAsset: 'colocation-customer-support-portal',
    environment: 'production',
    detectionSource: 'EuRePoC Dyadic Leak Intelligence',
    detectedAt: '2026-10-30T10:00:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'EuRePoC Dyadic #1937: Unauthorized portal account enumeration and public hack-and-leak data dump verification.',
    tags: ['EuRePoC', 'Hack-and-Leak', 'Data-Theft', 'Portal-Compromise', 'Critical-Infrastructure'],
    investigationId: 'INV-1937',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1937']
  },
  {
    id: 'INC-1924',
    title: 'Aviation Transport Portal Web Hijacking & DDoS Disruption (EuRePoC Dyadic #1924)',
    description: 'Hacktivist collective (al-Toufan) executed coordinated Layer-7 DDoS floods and web defacement targeting national airport and civil aviation web infrastructure (EuRePoC Dyadic #1924, DDoS/Defacement).',
    severity: 'HIGH',
    category: 'Network & Availability',
    affectedAsset: 'aviation-public-flight-portal',
    environment: 'production',
    detectionSource: 'Edge WAF & EuRePoC Critical Infra Feed',
    detectedAt: '2026-10-31T15:30:00Z',
    assignedAnalyst: 'Alex Rivera, Incident Responder',
    status: 'RESOLVED',
    evidence: 'EuRePoC Dyadic #1924: Synchronized Layer-7 HTTP flood bursts and origin CMS defacement attempt.',
    tags: ['EuRePoC', 'DDoS', 'Defacement', 'Hacktivist', 'Aviation', 'Availability'],
    investigationId: 'INV-1924',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1924']
  },
  {
    id: 'INC-1416',
    title: 'State Registries Prolonged Outage & Wiper Cyber-Attack (EuRePoC #4163)',
    description: 'Coordinated destructive cyber-attack disrupted unified national judicial and corporate registries, forcing multi-day service suspension to contain infrastructure wiping and restore sovereign data integrity (EuRePoC v1.3 #4163).',
    severity: 'CRITICAL',
    category: 'Critical Infrastructure & Availability',
    affectedAsset: 'national-state-registries-cluster',
    environment: 'production',
    detectionSource: 'EuRePoC State Infrastructure Telemetry',
    detectedAt: '2026-11-01T07:50:00Z',
    assignedAnalyst: 'Sarah Chen, Lead SecOps',
    status: 'RESOLVED',
    evidence: 'EuRePoC #4163 log: Privileged identity hijack targeting core state registry databases with destructive outage payload.',
    tags: ['EuRePoC', 'Wiper', 'Disruption', 'Prolonged-Outage', 'State-Registries', 'Critical-Infrastructure'],
    investigationId: 'INV-1416',
    memoryCommitted: true,
    recalledMemoryIds: ['MEM-1416']
  }
];

export const INITIAL_MEMORIES: HindsightMemory[] = [
  {
    id: 'MEM-1007',
    sourceIncidentId: 'INC-1007',
    title: 'Excessive IAM Permissions on Deployment Pipeline',
    type: 'INCIDENT',
    summary: 'CI/CD pipeline was granted overly permissive roles (Owner/Admin) instead of scoped service tokens, allowing unrestricted resource mutations.',
    rootCause: 'Lack of automated IAM permission boundary enforcement in Terraform pipeline template.',
    securityControl: 'Access Control',
    affectedAsset: 'cicd-deploy-runner-sa',
    remediation: [
      'Revoke Administrative permissions from runner',
      'Deploy custom minimal role definition with exact deployment capabilities',
      'Implement OIDC federated credentials replacing static service account keys'
    ],
    evidence: [
      'EVD-101: IAM policy JSON baseline comparison',
      'EVD-102: GitHub Actions workflow authentication audit log'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Developers defaulted to Admin role when staging builds failed on permission denials.',
      'Mandatory pre-commit linter required to catch broad IAM wildcards.'
    ],
    tags: ['IAM', 'Access Control', 'Least Privilege'],
    createdAt: '2026-01-16T17:00:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'REM-0019', targetType: 'REMEDIATION', relation: 'REMEDIATED_BY' }
    ]
  },
  {
    id: 'MEM-1015',
    sourceIncidentId: 'INC-1015',
    title: 'Public Database Exposure via Security Group Ingress',
    type: 'INCIDENT',
    summary: 'Staging debugging session opened port 5432 to 0.0.0.0/0 and was merged to production via hotfix branch bypassing peer review.',
    rootCause: 'Security group ingress rule override without branch protection review.',
    securityControl: 'Data Protection',
    affectedAsset: 'prod-replica-pg-01',
    remediation: [
      'Immediate revocation of 0.0.0.0/0 ingress rule',
      'Configured VPN bastion host for internal database administrative access',
      'Enforced Terraform Cloud drift blocking on production security groups'
    ],
    evidence: [
      'EVD-201: AWS Security Group ingress modification log',
      'EVD-202: VPC Flow connection attempt forensics'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Urgent developer hotfixes require automated guardrail blocking even during triage.',
      'Database ports must NEVER have public IP interfaces assigned.'
    ],
    tags: ['Network Security', 'PostgreSQL', 'Drift Detection'],
    createdAt: '2026-02-04T12:00:00Z',
    relationships: [
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1024',
    sourceIncidentId: 'INC-1024',
    title: 'Public Cloud Storage Exposure',
    type: 'INCIDENT',
    summary: 'A production storage bucket customer-data-bucket was provisioned with public read access due to an inherited IAM ACL template error.',
    rootCause: 'Incorrect access policy configuration exposed the storage bucket to public read access. Cloud formation template failed to override default bucket ACL.',
    securityControl: 'Access Control',
    affectedAsset: 'customer-data-bucket',
    remediation: [
      'Remove public access immediately via bucket policy patch',
      'Review organizational IAM policy across all cloud storage repositories',
      'Enable preventive organization-level Block Public Access (BPA) protection',
      'Enable continuous cloud configuration monitoring with automated alerts',
      'Validate access boundaries post-remediation using automated script'
    ],
    evidence: [
      'EVD-301: Configuration snapshot showing public read ACL enabled',
      'EVD-302: CloudTrail S3 PutBucketAcl API invocation trace',
      'EVD-303: Post-remediation verification scan confirmation'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Account-level Public Access Block must be enforced by org policy so individual buckets cannot be inadvertently exposed.',
      'Terraform modules must hardcode block_public_acls = true as an immutable argument.'
    ],
    tags: ['Cloud Storage', 'Access Policy', 'Public Access', 'IAM', 'Remediation'],
    createdAt: '2026-02-20T10:30:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'RELATED_TO' },
      { targetId: 'REM-0042', targetType: 'REMEDIATION', relation: 'REMEDIATED_BY' },
      { targetId: 'EVD-301', targetType: 'EVIDENCE', relation: 'SUPPORTED_BY' }
    ]
  },
  {
    id: 'MEM-1030',
    sourceIncidentId: 'INC-1030',
    title: 'Missing Security Audit Logging on Storage Events',
    type: 'INCIDENT',
    summary: 'Storage buckets provisioned by data analytics team omitted object-level read/write audit logging, violating SOC 2 CC7.2 monitoring requirements.',
    rootCause: 'Provisioning script did not attach CloudTrail data event logging filter.',
    securityControl: 'Logging & Monitoring',
    affectedAsset: 'analytics-lake-us-east',
    remediation: [
      'Enabled CloudWatch & CloudTrail data event logging with 365-day retention',
      'Configured SIEM ingestion rule for S3 DeleteObject and GetObject operations',
      'Created drift alarm for any bucket created without active logging'
    ],
    evidence: [
      'EVD-401: CloudTrail configuration manifest',
      'EVD-402: Compliance scanner audit pass certificate'
    ],
    severity: 'MEDIUM',
    status: 'ACTIVE',
    lessonsLearned: [
      'Data engineering pipelines had separate IaC modules not audited by SecOps team.',
      'Centralized module repository now mandated for all teams.'
    ],
    tags: ['Logging', 'Compliance', 'Audit Trail'],
    createdAt: '2026-03-12T15:00:00Z',
    relationships: [
      { targetId: 'ctrl-log', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1042',
    sourceIncidentId: 'INC-1042',
    title: 'Unrestricted Kubernetes API Server Ingress in Production EKS',
    type: 'INCIDENT',
    summary: 'EKS cluster upgrade script inadvertently reset endpointPublicAccess=true with publicAccessCidrs=0.0.0.0/0, exposing the Kubernetes control-plane API publicly.',
    rootCause: 'Cluster upgrade IaC script omitted explicit VPC private-endpoint lock and CIDR allowlist enforcement.',
    securityControl: 'Access Control',
    affectedAsset: 'k8s-prod-cluster-controlplane',
    remediation: [
      'Disable public endpoint access or restrict publicAccessCidrs strictly to corporate NAT/VPN gateways',
      'Audit kube-apiserver audit logs for unauthorized List/Exec/Secrets API calls during exposure window',
      'Rotate Kubernetes service account tokens and etcd-encrypted cluster secrets',
      'Add OPA Gatekeeper / Kyverno and Terraform Sentinel checks blocking 0.0.0.0/0 control-plane CIDRs'
    ],
    evidence: [
      'EVD-421: CloudTrail UpdateClusterConfig event capture',
      'EVD-422: Post-patch kubectl cluster-info private endpoint verification'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Managed Kubernetes upgrades must declare explicit endpoint_private_access=true in Terraform state.',
      'Continuous CSPM guardrails should auto-revert public kube-apiserver endpoints within 60 seconds.'
    ],
    tags: ['Kubernetes', 'EKS', 'API-Security', 'Public-Access', 'Container'],
    createdAt: '2026-10-03T10:00:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1045',
    sourceIncidentId: 'INC-1045',
    title: 'Hardcoded API Secret in Public GitHub Repository Commit',
    type: 'INCIDENT',
    summary: 'Developer commit pushed live Stripe production API key and AWS KMS HMAC signing secret to a public mirror repository, triggering automated secret scanning.',
    rootCause: 'Absence of pre-commit secret scanning hooks and local .env exclusion caused hardcoded production credentials to enter git history.',
    securityControl: 'Identity Management',
    affectedAsset: 'stripe-billing-webhook-service',
    remediation: [
      'Immediately revoke and rotate the exposed Stripe production API key and AWS KMS HMAC secret',
      'Audit Stripe billing events and CloudTrail API calls since commit timestamp for unauthorized replay',
      'Purge secret from git commit history via git-filter-repo and invalidate mirror caches',
      'Migrate secrets to AWS Secrets Manager / Vault and enforce pre-commit Gitleaks + GitHub Push Protection'
    ],
    evidence: [
      'EVD-451: GitHub Secret Scanning alert and commit SHA diff',
      'EVD-452: Key revocation timestamp & zero-abuse audit confirmation'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'GitHub Push Protection prevents live secrets from ever reaching remote branches.',
      'All production API keys must expire automatically or be injected exclusively via OIDC/Secrets Manager.'
    ],
    tags: ['Secret-Leak', 'Git', 'API-Key', 'Credential-Exposure', 'Secrets'],
    createdAt: '2026-10-05T11:30:00Z',
    relationships: [
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1048',
    sourceIncidentId: 'INC-1048',
    title: 'Anomalous Cross-Region Egress Spike on Customer Document Store',
    type: 'INCIDENT',
    summary: 'GuardDuty flagged 42 GB of customer PDF downloads to an unrecognized external IP using a hijacked IAM session token.',
    rootCause: 'Long-lived session credentials lacked IP-condition binding and egress anomaly auto-quarantine.',
    securityControl: 'Data Protection',
    affectedAsset: 'doc-archive-bucket-us-west-2',
    remediation: [
      'Immediately revoke compromised IAM session tokens and attach explicit aws:SourceIp deny policy',
      'Block malicious external IP ASN at WAF / Network Firewall and snapshot S3 server access logs',
      'Assess affected customer PDF objects for GDPR Art. 33 breach notification scope within 72 hours',
      'Enforce VPC Endpoint (S3 Gateway) bucket policy requiring traffic originate inside corporate VPC'
    ],
    evidence: [
      'EVD-481: GuardDuty Finding UnauthorizedAccess:S3/MaliciousIPCaller',
      'EVD-482: S3 Server Access Log manifest of accessed object keys'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Restricting sensitive S3 buckets to VPC Endpoints prevents stolen tokens from exfiltrating data externally.',
      'Automated GuardDuty-to-Lambda session revocation cuts exfiltration windows from minutes to seconds.'
    ],
    tags: ['Data-Exfiltration', 'GuardDuty', 'Egress-Anomaly', 'Session-Hijack', 'DLP'],
    createdAt: '2026-10-07T22:00:00Z',
    relationships: [
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-log', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1051',
    sourceIncidentId: 'INC-1051',
    title: 'Privilege Escalation via Lambda IAM Role PassRole Misconfiguration',
    type: 'INCIDENT',
    summary: 'Lambda execution role contained unbounded iam:PassRole permissions, enabling privilege escalation to AdministratorAccess.',
    rootCause: 'Overly permissive wildcard resource ("*") on iam:PassRole statement without IAM Permission Boundary.',
    securityControl: 'Access Control',
    affectedAsset: 'invoice-generator-lambda-execution-role',
    remediation: [
      'Scope iam:PassRole Resource ARN exclusively to approved non-privileged Lambda execution roles',
      'Attach an organizational IAM Permissions Boundary capping maximum effective privileges',
      'Audit CloudTrail AssumeRole and CreateFunction events for unauthorized role chaining',
      'Enable IAM Access Analyzer continuous CI checks on all serverless deployment pull requests'
    ],
    evidence: [
      'EVD-511: IAM Access Analyzer privilege escalation path graph',
      'EVD-512: Updated scoped IAM policy diff'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Unconstrained iam:PassRole is equivalent to administrative privilege escalation.',
      'Permission boundaries must be mandatory on all developer-managed serverless roles.'
    ],
    tags: ['IAM', 'Lambda', 'Privilege-Escalation', 'PassRole', 'Least-Privilege'],
    createdAt: '2026-10-08T15:00:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1055',
    sourceIncidentId: 'INC-1055',
    title: 'TLS 1.0/1.1 Deprecation Non-Compliance on Payment Gateway Load Balancer',
    type: 'INCIDENT',
    summary: 'Payment gateway ALB still accepted deprecated TLS 1.0/1.1 and weak CBC ciphers, failing PCI-DSS external compliance.',
    rootCause: 'Legacy ALB listener configuration retained ELBSecurityPolicy-2016-08 instead of TLS 1.3 modern baseline.',
    securityControl: 'Data Protection',
    affectedAsset: 'pay-alb-prod-external',
    remediation: [
      'Upgrade ALB HTTPS listener security policy to ELBSecurityPolicy-TLS13-1-2-2021-06',
      'Disable TLS 1.0, TLS 1.1, and all CBC-mode cipher suites across edge and origin balancers',
      'Re-run Qualys SSL Labs / PCI-DSS ASV scan to verify A+ cryptographic posture',
      'Enforce TLS policy compliance rule in AWS Config and Terraform module defaults'
    ],
    evidence: [
      'EVD-551: Qualys SSL Labs A+ verification scan post-upgrade',
      'EVD-552: ALB listener configuration snapshot'
    ],
    severity: 'MEDIUM',
    status: 'ACTIVE',
    lessonsLearned: [
      'Cryptographic policies on load balancers should be pinned to TLS 1.2+ / 1.3 via shared IaC modules.'
    ],
    tags: ['PCI-DSS', 'TLS', 'ALB', 'Cryptography', 'Encryption'],
    createdAt: '2026-10-09T18:00:00Z',
    relationships: [
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1060',
    sourceIncidentId: 'INC-1060',
    title: 'Ransomware Lateral Movement & SMB File Encryption Activity',
    type: 'INCIDENT',
    summary: 'Workstation malware deleted Volume Shadow Copies and attempted SMB file encryption across corporate NAS file shares before EDR containment.',
    rootCause: 'Unpatched SMBv2 lateral movement path and local administrator credential reuse allowed ransomware payload propagation.',
    securityControl: 'Incident Response',
    affectedAsset: 'corp-fileshare-nas-01',
    remediation: [
      'Immediately network-isolate infected workstation and affected SMB endpoints via EDR containment',
      'Disable SMBv1/unauthenticated lateral shares and revoke compromised Active Directory Kerberos TGTs',
      'Restore encrypted directories from immutable offline / WORM snapshots (do NOT pay ransom)',
      'Hunt across fleet for IOCs (vssadmin deletion, PsExec/WMI lateral pivots) and deploy LAPS'
    ],
    evidence: [
      'EVD-601: CrowdStrike EDR host containment & process tree forensic capture',
      'EVD-602: Immutable snapshot restoration integrity check'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Immutable air-gapped backups and automated EDR network isolation prevent catastrophic business downtime.',
      'Tiered Active Directory administration eliminates credential harvesting lateral movement.'
    ],
    tags: ['Ransomware', 'Malware', 'SMB', 'Lateral-Movement', 'EDR', 'Encryption'],
    createdAt: '2026-10-10T11:30:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1063',
    sourceIncidentId: 'INC-1063',
    title: 'Adversary-in-the-Middle Phishing & SSO Account Takeover',
    type: 'INCIDENT',
    summary: 'Executive clicked an AiTM phishing link that proxied push MFA and captured an active Okta session cookie and OAuth token.',
    rootCause: 'Legacy push-based MFA was vulnerable to real-time Adversary-in-the-Middle proxy interception without FIDO2 hardware binding.',
    securityControl: 'Identity Management',
    affectedAsset: 'okta-sso-finance-exec',
    remediation: [
      'Revoke all active Okta SSO sessions, refresh tokens, and unauthorized third-party OAuth app grants',
      'Reset user password and require re-enrollment using phishing-resistant FIDO2 / WebAuthn passkeys',
      'Audit mailbox forwarding rules, wire-transfer requests, and SaaS downloads during takeover window',
      'Block malicious AiTM phishing domain at Secure Email Gateway and DNS resolver'
    ],
    evidence: [
      'EVD-631: Okta session revocation & impossible travel audit log',
      'EVD-632: Phishing domain IOC takedown & OAuth audit report'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Only FIDO2/WebAuthn hardware-bound MFA prevents Adversary-in-the-Middle session cookie theft.'
    ],
    tags: ['Phishing', 'ATO', 'MFA', 'Okta', 'SSO', 'OAuth', 'Session-Cookie'],
    createdAt: '2026-10-11T14:00:00Z',
    relationships: [
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1067',
    sourceIncidentId: 'INC-1067',
    title: 'SQL Injection Exploitation Attempt on Customer Order API',
    type: 'INCIDENT',
    summary: 'String-interpolated SQL query in order search endpoint permitted UNION SELECT database extraction until WAF blocking and hotfix.',
    rootCause: 'Raw SQL string concatenation in legacy search controller bypassed ORM parameterized query binding.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'orders-api-v2-gateway',
    remediation: [
      'Deploy immediate WAF virtual patch blocking SQLi syntax (UNION SELECT, stacked queries, sleep probes)',
      'Refactor endpoint to strictly use parameterized prepared statements / ORM query bindings',
      'Rotate database service credentials and audit PostgreSQL query logs for table exfiltration',
      'Enable SAST Semgrep SQLi rule in CI/CD blocking string concatenation in SQL sinks'
    ],
    evidence: [
      'EVD-671: WAF SQLi block telemetry and APM stack trace',
      'EVD-672: Parameterized query PR diff & DAST verification pass'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'SAST rules must fail builds on any raw string interpolation inside database queries.'
    ],
    tags: ['SQLi', 'SQL-Injection', 'OWASP', 'WAF', 'API', 'Parameterized-Query'],
    createdAt: '2026-10-12T19:00:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1071',
    sourceIncidentId: 'INC-1071',
    title: 'Volumetric HTTP/2 Flood DDoS Exhausting Checkout API',
    type: 'INCIDENT',
    summary: 'Distributed Layer-7 HTTP/2 flood overwhelmed edge checkout routes until adaptive WAF rate-limiting and JA3 fingerprint challenge engaged.',
    rootCause: 'Missing per-IP burst rate limiting and unauthenticated heavy checkout endpoint allowed botnet resource exhaustion.',
    securityControl: 'Incident Response',
    affectedAsset: 'edge-checkout-ingress-lb',
    remediation: [
      'Enable Cloudflare Under Attack / Managed Challenge and adaptive Layer-7 rate-limiting rules',
      'Block abusive ASNs and anomalous JA3/HTTP2 Rapid Reset signatures at edge WAF',
      'Configure autoscaling connection-pool caps and circuit breakers on origin checkout pods',
      'Verify origin IP addresses are hidden behind CDN to prevent direct-to-origin DDoS bypass'
    ],
    evidence: [
      'EVD-711: Edge RPS mitigation graph showing 99% botnet drop rate',
      'EVD-712: Origin checkout p95 latency recovery telemetry'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Edge rate-limiting and origin IP cloaking must remain active on all revenue-critical API routes.'
    ],
    tags: ['DDoS', 'Flood', 'Botnet', 'Rate-Limit', 'Availability', 'HTTP/2'],
    createdAt: '2026-10-13T21:00:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1075',
    sourceIncidentId: 'INC-1075',
    title: 'Malicious Typosquatted npm Package in CI/CD Build Pipeline',
    type: 'INCIDENT',
    summary: 'Typosquatted package executed a malicious postinstall script during CI build, attempting DNS exfiltration of build secrets.',
    rootCause: 'Unpinned lockfile allowed dependency confusion/typosquatting without SBOM signature verification or egress firewalling.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'web-checkout-build-pipeline',
    remediation: [
      'Purge malicious dependency, pin package-lock.json integrity hashes, and quarantine tainted build artifacts',
      'Rotate all CI/CD secrets, npm publish tokens, and cloud OIDC/deployment keys exposed to runner',
      'Configure --ignore-scripts or private artifact proxy (Artifactory/Verdaccio) with malware scanning',
      'Restrict CI runner outbound network egress to allowlisted registry domains only'
    ],
    evidence: [
      'EVD-751: SBOM diff & malicious postinstall AST trace',
      'EVD-752: Clean reproducible build verification hash'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'CI runners should enforce strict egress allowlists and immutable lockfile checks (npm ci).'
    ],
    tags: ['Supply-Chain', 'npm', 'Dependency', 'SBOM', 'CI/CD', 'Malware'],
    createdAt: '2026-10-14T14:30:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1079',
    sourceIncidentId: 'INC-1079',
    title: 'Dangling CNAME Subdomain Takeover on Legacy Marketing Portal',
    type: 'INCIDENT',
    summary: 'Decommissioned CloudFront distribution left an orphaned Route53 CNAME record vulnerable to third-party subdomain takeover.',
    rootCause: 'Infrastructure teardown deleted cloud origin distribution without removing corresponding DNS CNAME record.',
    securityControl: 'Configuration Management',
    affectedAsset: 'promo.company.io (Route53 CNAME)',
    remediation: [
      'Immediately delete dangling Route53 CNAME record for promo.company.io',
      'Audit all wildcard *.company.io session cookies to enforce strict HostOnly / SameSite attributes',
      'Scan all organizational DNS zones for unallocated cloud CNAME/A targets',
      'Couple DNS record lifecycle strictly with origin resource modules in Terraform'
    ],
    evidence: [
      'EVD-791: Route53 DNS change batch confirmation',
      'EVD-792: External attack surface monitor clean scan'
    ],
    severity: 'MEDIUM',
    status: 'ACTIVE',
    lessonsLearned: [
      'DNS teardown must occur prior to or atomically with cloud origin deprovisioning.'
    ],
    tags: ['DNS', 'Subdomain-Takeover', 'CNAME', 'Route53', 'Configuration'],
    createdAt: '2026-10-15T16:00:00Z',
    relationships: [
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1083',
    sourceIncidentId: 'INC-1083',
    title: 'Insider Threat Unauthorized Bulk CRM Customer List Export',
    type: 'INCIDENT',
    summary: 'Departing employee performed bulk CRM report exports to personal cloud storage prior to scheduled offboarding.',
    rootCause: 'Lack of automated DLP export throttling and delayed offboarding role downgrade upon resignation notice.',
    securityControl: 'Data Protection',
    affectedAsset: 'salesforce-enterprise-crm',
    remediation: [
      'Immediately suspend user SSO/CRM sessions and revoke personal device sync tokens',
      'Preserve forensic CRM export logs and initiate legal/HR data retrieval & preservation notice',
      'Configure Salesforce Transaction Security & CASB DLP blocking bulk CSV exports (>500 rows)',
      'Automate HRIS-to-IdP offboarding trigger placing departing users into read-only restricted group'
    ],
    evidence: [
      'EVD-831: Salesforce EventLogFile CSV export audit trail',
      'EVD-832: IdP session termination confirmation'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Automated DLP export caps and immediate HRIS offboarding guardrails prevent pre-departure IP leakage.'
    ],
    tags: ['Insider-Threat', 'DLP', 'Bulk-Export', 'CRM', 'Offboarding'],
    createdAt: '2026-10-16T20:00:00Z',
    relationships: [
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1087',
    sourceIncidentId: 'INC-1087',
    title: 'Server-Side Request Forgery (SSRF) Accessing EC2 IMDSv1 Credentials',
    type: 'INCIDENT',
    summary: 'Unvalidated URL fetch inside PDF renderer allowed attackers to query 169.254.169.254 IMDSv1 metadata and harvest temporary IAM credentials.',
    rootCause: 'EC2 instances allowed IMDSv1 without session-token headers and application proxy lacked private-CIDR SSRF egress validation.',
    securityControl: 'Access Control',
    affectedAsset: 'pdf-renderer-ec2-cluster',
    remediation: [
      'Enforce IMDSv2 (HttpTokens=required, HttpPutResponseHopLimit=1) across all EC2 launch templates',
      'Revoke exposed temporary IAM instance role credentials and audit CloudTrail activity',
      'Add strict URL scheme/hostname allowlist and block RFC1918/link-local (169.254.0.0/16) in renderer proxy',
      'Enable AWS Config rule ec2-imdsv2-check to alert on any non-compliant compute instance'
    ],
    evidence: [
      'EVD-871: EC2 modify-instance-metadata-options HttpTokens=required log',
      'EVD-872: SSRF regression test returning 403 Blocked'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Mandating IMDSv2 across all cloud compute nodes neutralizes link-local credential theft via SSRF.'
    ],
    tags: ['SSRF', 'IMDSv1', 'Metadata', 'EC2', 'IAM-Credentials'],
    createdAt: '2026-10-17T18:00:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1096',
    sourceIncidentId: 'INC-1096',
    title: 'Malicious Credential-Harvesting URL Campaign (UCSD / AZSecure)',
    type: 'INCIDENT',
    summary: 'Lexical URL ML and AZSecure threat intelligence flagged lookalike SSO phishing domains targeting finance staff.',
    rootCause: 'Unfiltered newly registered punycode domains bypassed legacy email blocklists prior to lexical ML classification.',
    securityControl: 'Identity Management',
    affectedAsset: 'corporate-email-gateway-01',
    remediation: [
      'Quarantine all matching phishing emails and block malicious punycode domains at DNS & Secure Email Gateway',
      'Revoke SSO sessions for any users who clicked the URL and enforce FIDO2 passkey authentication',
      'Submit lookalike domains for registrar takedown and update DMARC/BIMI brand protection',
      'Deploy real-time URL lexical + domain-age quarantine rule on inbound corporate mail'
    ],
    evidence: [
      'EVD-961: UCSD lexical URL classifier score & WHOIS age report',
      'EVD-962: Email gateway quarantine & zero-compromise SSO audit'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Domain-age and lexical entropy rules catch zero-day phishing links before reputation blocklists update.'
    ],
    tags: ['Malicious-URL', 'Phishing', 'UCSD', 'AZSecure', 'ATO'],
    createdAt: '2026-10-18T12:00:00Z',
    relationships: [
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1098',
    sourceIncidentId: 'INC-1098',
    title: 'IoT & Host Botnet C2 Beacon Activity (CTU-13 / IoT-23)',
    type: 'INCIDENT',
    summary: 'Telemetry gateway exhibited Mirai/Neris botnet C2 beaconing and DGA DNS resolution patterns.',
    rootCause: 'Default SSH/Telnet credentials and unsegmented IoT VLAN allowed botnet loader infection and C2 callback.',
    securityControl: 'Incident Response',
    affectedAsset: 'iot-telemetry-gateway-07',
    remediation: [
      'Isolate infected IoT/edge gateway VLAN and sinkhole C2/DGA domains at recursive DNS firewall',
      'Reflash compromised gateway firmware from signed golden image and disable Telnet/password SSH',
      'Rotate gateway device certificates and restrict egress exclusively to central telemetry collector IP',
      'Enable continuous biflow periodicity monitoring modeled on CTU-13 & IoT-23 signatures'
    ],
    evidence: [
      'EVD-981: Stratosphere biflow periodicity & DGA NXDOMAIN capture',
      'EVD-982: Signed firmware reflash & VLAN micro-segmentation proof'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'IoT gateways must sit in egress-restricted micro-segments with zero arbitrary Internet DNS/TCP access.'
    ],
    tags: ['Botnet', 'CTU-13', 'IoT-23', 'C2', 'DGA', 'Network'],
    createdAt: '2026-10-19T14:30:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1102',
    sourceIncidentId: 'INC-1102',
    title: 'SMBv1 EternalBlue (MS17-010) & DoublePulsar Exploit Attempt',
    type: 'INCIDENT',
    summary: 'Suricata IPS blocked EternalBlue MS17-010 kernel pool overflow and DoublePulsar probes targeting legacy SMBv1.',
    rootCause: 'Legacy Windows file server retained SMBv1 protocol enabled without MS17-010 security patch.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'legacy-win2008-fileserver',
    remediation: [
      'Immediately block TCP/445 lateral SMB across untrusted subnets and isolate target host',
      'Disable SMBv1 protocol across all Windows hosts via GPO and apply MS17-010 patch',
      'Scan subnet for DoublePulsar kernel backdoor implant and verify clean memory state',
      'Migrate legacy file server workloads to patched SMBv3 hardened storage'
    ],
    evidence: [
      'EVD-1021: Suricata EternalBlue PCAP alert & dropped frame capture',
      'EVD-1022: SMBv1 disabled verification & MS17-010 patch compliance scan'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'SMBv1 must be permanently disabled organization-wide to eliminate wormable EternalBlue ransomware vectors.'
    ],
    tags: ['EternalBlue', 'SMBv1', 'MS17-010', 'Shadowbrokers', 'Ransomware'],
    createdAt: '2026-10-20T17:00:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1105',
    sourceIncidentId: 'INC-1105',
    title: 'ICS / SCADA Unauthorized Modbus Coil Write Injection (UAH ICS)',
    type: 'INCIDENT',
    summary: 'OT sensor flagged unauthorized Modbus/TCP register write injection targeting substation PLC actuators.',
    rootCause: 'Lack of IT/OT Purdue Model firewall isolation and unauthenticated cleartext Modbus/TCP protocol.',
    securityControl: 'Configuration Management',
    affectedAsset: 'scada-plc-substation-03',
    remediation: [
      'Place PLC controller into verified safe-state manual supervision and block rogue Modbus source IP',
      'Enforce strict IT/OT firewall allowlist allowing Modbus/TCP only from authorized Engineering HMI',
      'Audit PLC ladder logic & setpoint integrity against known-good cryptographic baseline',
      'Deploy passive ICS DPI sensor (Zeek/Nozomi) alerting on any out-of-policy Modbus write codes'
    ],
    evidence: [
      'EVD-1051: Modbus/TCP 0x06 unauthorized write packet capture',
      'EVD-1052: PLC ladder logic checksum verification & OT firewall rule diff'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'OT/ICS controllers require unidirectional/allowlisted network zones and immutable setpoint verification.'
    ],
    tags: ['ICS', 'SCADA', 'Modbus', 'PLC', 'OT-Security'],
    createdAt: '2026-10-21T10:30:00Z',
    relationships: [
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1108',
    sourceIncidentId: 'INC-1108',
    title: 'Windows PE Binary & Kernel Process Hollowing (EMBER / PE-API)',
    type: 'INCIDENT',
    summary: 'Static EMBER model and dynamic kernel API hook stopped unsigned PE trojan attempting process hollowing.',
    rootCause: 'Build agent permitted execution of unsigned binaries downloaded from external developer script.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'win-build-agent-09',
    remediation: [
      'Quarantine PE binary, terminate hollowed host process, and isolate build agent via EDR',
      'Rotate cached Windows/CI credentials (LSASS / SSH keys) on the affected endpoint',
      'Enforce Windows AppLocker / WDAC policy blocking execution of unsigned binaries in temp paths',
      'Re-image ephemeral build agent from immutable golden template with EMBER pre-exec scanning'
    ],
    evidence: [
      'EVD-1081: EMBER feature vector score (0.98) & Kernel API injection trace',
      'EVD-1082: WDAC policy enforcement & agent re-image confirmation'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Combining static EMBER PE classification with kernel syscall monitoring stops packed zero-day malware.'
    ],
    tags: ['EMBER', 'PE-API', 'Kernel', 'Malware', 'ADFA', 'EDR'],
    createdAt: '2026-10-22T18:30:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1112',
    sourceIncidentId: 'INC-1112',
    title: 'Encrypted TLS Attack Flow & JA3 Tunneling Anomaly (HIKARI-2021)',
    type: 'INCIDENT',
    summary: 'Encrypted flow ML detected non-standard JA3 TLS client fingerprints and rhythmic outbound data bursts.',
    rootCause: 'Permissive outbound TLS egress allowed unauthorized encrypted C2/exfiltration channels without SNI/JA3 inspection.',
    securityControl: 'Logging & Monitoring',
    affectedAsset: 'tls-egress-proxy-prod',
    remediation: [
      'Block anomalous JA3 fingerprint and destination ASN at egress proxy & next-gen firewall',
      'Trace internal source workload PID via host socket telemetry and terminate unauthorized tunnel',
      'Enable strict SNI/destination allowlisting for production egress proxies',
      'Stream continuous encrypted flow metadata (JA3/timing) into SIEM ML anomaly detector'
    ],
    evidence: [
      'EVD-1121: HIKARI-2021 encrypted flow anomaly & JA3 mismatch capture',
      'EVD-1122: Egress proxy block policy & clean flow confirmation'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Encrypted traffic metadata (JA3 + inter-packet timing) reveals covert C2 without breaking TLS privacy.'
    ],
    tags: ['HIKARI-2021', 'TLS', 'JA3', 'Encrypted-Traffic', 'Flow-Anomaly'],
    createdAt: '2026-10-23T15:00:00Z',
    relationships: [
      { targetId: 'ctrl-log', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1115',
    sourceIncidentId: 'INC-1115',
    title: 'CloudTrail Multi-Account IAM Enumeration & Snapshot Discovery (flaws.cloud)',
    type: 'INCIDENT',
    summary: 'CloudTrail ML detected reconnaissance bursts (ListBuckets, GetCallerIdentity, DescribeSnapshots) from compromised IAM user key.',
    rootCause: 'Long-lived static IAM access key lacked MFA/IP condition and triggered rapid automated reconnaissance.',
    securityControl: 'Access Control',
    affectedAsset: 'aws-org-prod-iam-controlplane',
    remediation: [
      'Immediately deactivate and delete the compromised static IAM access key and revoke active STS sessions',
      'Audit CloudTrail logs for any CreateSnapshot, ModifySnapshotAttribute, or GetObject calls',
      'Migrate human & automation identities from static IAM keys to short-lived SSO / OIDC STS tokens',
      'Deploy automated CloudTrail detection rule alerting on >15 AccessDenied enumeration events/min'
    ],
    evidence: [
      'EVD-1151: CloudTrail JSON enumeration sequence & AccessDenied burst log',
      'EVD-1152: IAM key deactivation & clean snapshot sharing audit'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Automated reconnaissance spikes in CloudTrail reliably signal compromised IAM credentials within seconds.'
    ],
    tags: ['CloudTrail', 'flaws.cloud', 'IAM', 'Enumeration', 'Access-Control'],
    createdAt: '2026-10-24T22:00:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-log', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1254',
    sourceIncidentId: 'INC-1254',
    title: 'SolarWinds Supply-Chain Trojan & Identity Federation Compromise (EuRePoC #1254)',
    type: 'INCIDENT',
    summary: 'Verified remediation playbook for trojanized signed software updates (SUNBURST) and Golden SAML federation token forgery.',
    rootCause: 'Compromised build pipeline injected malicious MSIL payload prior to code signing, followed by ADFS signing certificate theft.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'solarwinds-orion-build-server',
    remediation: [
      'Isolate trojanized Orion / build servers from network and revoke compromised code-signing & ADFS SAML certificates',
      'Hunt for SUNBURST DGA C2 domains (avsvmcloud[.]com) across historical DNS and proxy telemetry',
      'Re-architect CI/CD with SLSA Level 3 reproducible builds, ephemeral runners, and HSM-protected signing keys',
      'Enforce conditional access and hardware FIDO2 MFA on identity federation providers'
    ],
    evidence: [
      'EVD-1254A: Signed binary provenance audit & SUNBURST C2 DNS sinkhole trace',
      'EVD-1254B: SAML token signing certificate rotation & clean SLSA rebuild proof'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Reproducible builds and strict egress firewalling on monitoring servers detect supply-chain implants early.'
    ],
    tags: ['EuRePoC', 'Supply-Chain', 'SolarWinds', 'SUNBURST', 'APT29', 'Data-Theft'],
    createdAt: '2026-10-25T14:00:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1319',
    sourceIncidentId: 'INC-1319',
    title: 'Healthcare Ransomware & Double Extortion Playbook (EuRePoC #3196)',
    type: 'INCIDENT',
    summary: 'Verified containment & recovery solution for BlackCat/ALPHV double-extortion ransomware entering via un-MFA remote portal.',
    rootCause: 'External Citrix remote-access account lacked hardware MFA, allowing ransomware staging, 6 TB PHI exfiltration, and mass encryption.',
    securityControl: 'Incident Response',
    affectedAsset: 'healthcare-claims-citrix-gateway',
    remediation: [
      'Sever external Citrix/VPN remote gateways and isolate encrypted endpoints & domain controllers via EDR',
      'Reset krbtgt twice, revoke all Active Directory service tickets, and terminate staging exfiltration hosts',
      'Restore clinical & billing workloads solely from air-gapped immutable WORM snapshots (zero ransom payment)',
      'Mandate phishing-resistant FIDO2 MFA across all remote gateways and deploy continuous DLP egress throttling'
    ],
    evidence: [
      'EVD-1319A: BlackCat ALPHV EDR process containment & Citrix auth forensic log',
      'EVD-1319B: Immutable snapshot restoration integrity & HIPAA §164.404 notification dossier'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Zero exceptions to hardware MFA on external Citrix/VPN portals prevents healthcare systemic outages.'
    ],
    tags: ['EuRePoC', 'Ransomware', 'BlackCat', 'Double-Extortion', 'Doxing', 'HIPAA'],
    createdAt: '2026-10-26T16:30:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1514',
    sourceIncidentId: 'INC-1514',
    title: 'Satellite / Edge Management-Plane AcidRain Wiper Defense (EuRePoC #1514)',
    type: 'INCIDENT',
    summary: 'Verified solution for destructive AcidRain wiper malware distributed via compromised telecom management VPN.',
    rootCause: 'Exposed external VPN management interface lacked dual-party firmware push signing, allowing destructive flash-erase ELF push.',
    securityControl: 'Incident Response',
    affectedAsset: 'ka-sat-modem-management-plane',
    remediation: [
      'Sever compromised management-plane push channels and block rogue external VPN management subnets immediately',
      'Revoke all management SSH/TLS certificates and capture volatile memory images from surviving nodes',
      'Require cryptographic dual-party signing on management-plane updates and enforce out-of-band hardware recovery',
      'Reflash bricked terminals from signed offline golden images and verify European telecom link integrity'
    ],
    evidence: [
      'EVD-1514A: AcidRain ELF flash-wipe IOC capture & management VPN ACL lockdown',
      'EVD-1514B: Signed firmware recovery verification across affected satellite modems'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Management planes controlling fleets of embedded devices must require multi-party cryptographic signing.'
    ],
    tags: ['EuRePoC', 'Wiper', 'AcidRain', 'Disk-Wipe', 'Satellite', 'Disruption'],
    createdAt: '2026-10-27T13:00:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1234',
    sourceIncidentId: 'INC-1234',
    title: 'Vendor Supply-Chain Play Ransomware & Double Extortion (EuRePoC #2346)',
    type: 'INCIDENT',
    summary: 'Verified remediation for third-party software vendor Play ransomware breach involving 907 GB government & transport exfiltration.',
    rootCause: 'Unpatched third-party vendor edge gateway and flat inter-agency file shares permitted lateral encryption and bulk data theft.',
    securityControl: 'Data Protection',
    affectedAsset: 'xplain-gov-vendor-fileshare',
    remediation: [
      'Sever third-party vendor B2B tunnels and isolate affected file shares while preserving forensic timeline',
      'Ingest dark web leak manifest hashes to classify exposed government/transport records for rapid containment',
      'Deploy zero-trust micro-segmentation between external suppliers and classified/sensitive government repositories',
      'Enforce 24-hour critical edge CVE patching SLAs and immutable air-gapped backups across all software suppliers'
    ],
    evidence: [
      'EVD-1234A: Vendor tunnel isolation & 907 GB exfiltration classification inventory',
      'EVD-1234B: Micro-segmentation policy diff & clean backup recovery validation'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Supplier environments handling government or transport data require strict zero-trust enclave isolation.'
    ],
    tags: ['EuRePoC', 'Ransomware', 'Play-Ransomware', 'Doxing', 'Supply-Chain', 'Data-Protection'],
    createdAt: '2026-10-28T17:45:00Z',
    relationships: [
      { targetId: 'ctrl-dp', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1392',
    sourceIncidentId: 'INC-1392',
    title: 'OilRig (APT34) Windows Kernel CVE-2024-30088 Espionage Mitigation (EuRePoC #3924)',
    type: 'INCIDENT',
    summary: 'Verified eradication playbook for APT34 exploitation of public-facing Exchange/web servers followed by Windows Kernel LPE.',
    rootCause: 'Unpatched public-facing web service and Windows Kernel TOCTOU race condition (CVE-2024-30088) enabled SYSTEM token elevation.',
    securityControl: 'Vulnerability Management',
    affectedAsset: 'ministry-exchange-web-server-01',
    remediation: [
      'Isolate breached Exchange/web host, block APT34 C2 domains/IPs, and apply Microsoft patch for CVE-2024-30088 fleet-wide',
      'Purge custom web shells and hidden scheduled tasks; rotate domain/ministry Kerberos & service credentials',
      'Deploy ETW kernel token-stealing detection rules and restrict outbound DNS/HTTPS from DMZ servers',
      'Verify kernel patch compliance and conduct memory forensics confirming absence of OilRig implants'
    ],
    evidence: [
      'EVD-1392A: CVE-2024-30088 kernel exploit ETW trace & web shell purge log',
      'EVD-1392B: Microsoft security update verification & DMZ egress deny verification'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Kernel LPE CVEs on internet-facing Exchange/web servers must be emergency-patched within 24 hours.'
    ],
    tags: ['EuRePoC', 'APT34', 'OilRig', 'CVE-2024-30088', 'Kernel', 'Espionage'],
    createdAt: '2026-10-29T19:00:00Z',
    relationships: [
      { targetId: 'ctrl-vm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-log', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1937',
    sourceIncidentId: 'INC-1937',
    title: 'Customer Portal Compromise & Hack-and-Leak Mitigation (EuRePoC Dyadic #1937)',
    type: 'INCIDENT',
    summary: 'Verified response playbook for customer support portal intrusion resulting in credential/account hack-and-leak.',
    rootCause: 'Over-privileged portal support API lacked MFA step-up and rate-limited pagination controls on tenant records.',
    securityControl: 'Access Control',
    affectedAsset: 'colocation-customer-support-portal',
    remediation: [
      'Disable exposed support portal endpoints, invalidate all active tenant/staff sessions, and rotate API keys',
      'Inspect access logs to compile exact list of compromised customer tenant accounts for mandatory password/key reset',
      'Enforce hardware MFA on support consoles and implement cursor pagination + anomaly rate-limiting on tenant APIs',
      'Publish verified customer security advisory and monitor dark web channels for secondary credential replay'
    ],
    evidence: [
      'EVD-1937A: Portal API access audit log & session invalidation certificate',
      'EVD-1937B: Rate-limiter + FIDO2 MFA deployment proof'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Customer support portals require strict RBAC tenant isolation and bulk-export anomaly rate limits.'
    ],
    tags: ['EuRePoC', 'Hack-and-Leak', 'Data-Theft', 'Portal-Compromise', 'Access-Control'],
    createdAt: '2026-10-30T15:30:00Z',
    relationships: [
      { targetId: 'ctrl-ac', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-iam', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  },
  {
    id: 'MEM-1924',
    sourceIncidentId: 'INC-1924',
    title: 'Critical Transport Portal DDoS & Web Defacement Recovery (EuRePoC Dyadic #1924)',
    type: 'INCIDENT',
    summary: 'Verified mitigation for coordinated hacktivist Layer-7 DDoS floods and web defacement probes against aviation infrastructure.',
    rootCause: 'Direct origin IP exposure and missing CMS file-integrity / adaptive WAF rules allowed traffic saturation.',
    securityControl: 'Incident Response',
    affectedAsset: 'aviation-public-flight-portal',
    remediation: [
      'Engage Anycast WAF managed challenge & BGP Flowspec rate-limiting to absorb Layer-7 DDoS flood',
      'Cloak origin web server IPs exclusively behind CDN/WAF allowlists and restore verified clean web assets',
      'Lock CMS admin routes behind VPN/Zero-Trust Access and enable real-time web integrity monitoring',
      'Verify <200ms flight status portal latency and uninterrupted public availability'
    ],
    evidence: [
      'EVD-1924A: Edge WAF DDoS scrub graph & origin IP cloak verification',
      'EVD-1924B: Clean CMS file checksum validation'
    ],
    severity: 'HIGH',
    status: 'ACTIVE',
    lessonsLearned: [
      'Origin IP cloaking behind Anycast WAF neutralizes hacktivist DDoS + defacement campaigns.'
    ],
    tags: ['EuRePoC', 'DDoS', 'Defacement', 'Aviation', 'Availability'],
    createdAt: '2026-10-31T19:00:00Z',
    relationships: [
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'MAPS_TO' }
    ]
  },
  {
    id: 'MEM-1416',
    sourceIncidentId: 'INC-1416',
    title: 'State Registries Prolonged Outage & Infrastructure Wiper Recovery (EuRePoC #4163)',
    type: 'INCIDENT',
    summary: 'Verified sovereign registry recovery playbook for destructive wiper cyber-attacks causing prolonged national service disruption.',
    rootCause: 'Compromised privileged administration credentials enabled lateral wiper deployment across synchronized registry clusters.',
    securityControl: 'Configuration Management',
    affectedAsset: 'national-state-registries-cluster',
    remediation: [
      'Execute emergency air-gap isolation of registry database nodes to halt wiper replication across backups',
      'Revoke all privileged infrastructure/hypervisor tokens and rebuild clean management enclave from offline media',
      'Verify cryptographic checksums of immutable offline database backups prior to staged registry restoration',
      'Enforce hardware-token PAM (Privileged Access Management) with session recording and immutable off-site WORM snapshots'
    ],
    evidence: [
      'EVD-1416A: Emergency network air-gap log & PAM credential revocation certificate',
      'EVD-1416B: Registry cryptographic checksum integrity & staged service restoration audit'
    ],
    severity: 'CRITICAL',
    status: 'ACTIVE',
    lessonsLearned: [
      'Offline air-gapped WORM replicas with out-of-band PAM are essential to survive state-level wiper campaigns.'
    ],
    tags: ['EuRePoC', 'Wiper', 'Disruption', 'Prolonged-Outage', 'State-Registries'],
    createdAt: '2026-11-01T14:20:00Z',
    relationships: [
      { targetId: 'ctrl-cm', targetType: 'CONTROL', relation: 'MAPS_TO' },
      { targetId: 'ctrl-ir', targetType: 'CONTROL', relation: 'RELATED_TO' }
    ]
  }
];

export const INITIAL_FINDINGS: Finding[] = [
  {
    id: 'FND-081',
    incidentId: 'INC-1024',
    title: 'Misconfigured IAM Policy Allowed Public Storage Read',
    rootCause: 'Incorrect access policy configuration exposed the storage bucket to public read access.',
    securityControl: 'Access Control',
    severity: 'HIGH',
    status: 'RESOLVED',
    firstSeen: '2026-01-14',
    lastSeen: '2026-02-18',
    occurrenceCount: 6,
    isRecurring: true,
    remediationIds: ['REM-0042']
  },
  {
    id: 'FND-082',
    incidentId: 'INC-1038',
    title: 'Recurring Public Exposure via Unscoped Storage Bucket ACL',
    rootCause: 'Deployment automation bypassed organization-level Public Access Block.',
    securityControl: 'Access Control',
    severity: 'HIGH',
    status: 'OPEN',
    firstSeen: '2026-01-14',
    lastSeen: '2026-09-28',
    occurrenceCount: 8,
    isRecurring: true,
    remediationIds: ['REM-0051']
  },
  {
    id: 'FND-075',
    incidentId: 'INC-1015',
    title: 'Security Group Ingress Permitted 0.0.0.0/0 on Port 5432',
    rootCause: 'Ad-hoc staging rule committed directly to production environment.',
    securityControl: 'Data Protection',
    severity: 'CRITICAL',
    status: 'RESOLVED',
    firstSeen: '2026-02-02',
    lastSeen: '2026-02-02',
    occurrenceCount: 2,
    isRecurring: false,
    remediationIds: ['REM-0031']
  },
  {
    id: 'FND-063',
    incidentId: 'INC-1030',
    title: 'Missing Audit Log Event Filter on Storage Buckets',
    rootCause: 'IaC module omitted CloudTrail event recording.',
    securityControl: 'Logging & Monitoring',
    severity: 'MEDIUM',
    status: 'RESOLVED',
    firstSeen: '2026-03-10',
    lastSeen: '2026-03-10',
    occurrenceCount: 3,
    isRecurring: false,
    remediationIds: ['REM-0038']
  },
  {
    id: 'FND-1254',
    incidentId: 'INC-1254',
    title: 'Supply-Chain Signed Binary Backdoor & SAML Forgery (EuRePoC #1254)',
    rootCause: 'Compromised CI build server injected SUNBURST trojan prior to code signing.',
    securityControl: 'Vulnerability Management',
    severity: 'CRITICAL',
    status: 'RESOLVED',
    firstSeen: '2026-10-25',
    lastSeen: '2026-10-25',
    occurrenceCount: 1,
    isRecurring: false,
    remediationIds: ['REM-1254']
  },
  {
    id: 'FND-1319',
    incidentId: 'INC-1319',
    title: 'Un-MFA Remote Gateway Exploited for BlackCat Ransomware (EuRePoC #3196)',
    rootCause: 'Citrix remote-access account lacked hardware FIDO2 MFA enforcement.',
    securityControl: 'Incident Response',
    severity: 'CRITICAL',
    status: 'RESOLVED',
    firstSeen: '2026-10-26',
    lastSeen: '2026-10-26',
    occurrenceCount: 2,
    isRecurring: true,
    remediationIds: ['REM-1319']
  },
  {
    id: 'FND-1514',
    incidentId: 'INC-1514',
    title: 'Unsigned Management-Plane Push Used to Deploy AcidRain Wiper (EuRePoC #1514)',
    rootCause: 'Misconfigured satellite management VPN allowed unsigned destructive flash-erase ELF push.',
    securityControl: 'Incident Response',
    severity: 'CRITICAL',
    status: 'RESOLVED',
    firstSeen: '2026-10-27',
    lastSeen: '2026-10-27',
    occurrenceCount: 1,
    isRecurring: false,
    remediationIds: ['REM-1514']
  }
];

export const INITIAL_REMEDIATIONS: RemediationItem[] = [
  {
    id: 'REM-0042',
    description: 'Review IAM policy configuration and enforce account-wide block public access',
    incidentId: 'INC-1024',
    rootCause: 'Incorrect access policy configuration exposed storage bucket.',
    control: 'Access Control',
    owner: 'Alex Rivera (SecOps)',
    priority: 'HIGH',
    status: 'COMPLETED',
    createdDate: '2026-02-18',
    dueDate: '2026-02-22',
    completedDate: '2026-02-20',
    evidence: 'EVD-301: Configuration snapshot, EVD-303: Post-remediation verification scan',
    verificationNotes: 'Verified via automated compliance scan. All public buckets resolved.'
  },
  {
    id: 'REM-0051',
    description: 'Enforce preventive IAM service control policy (SCP) blocking public storage bucket ACLs',
    incidentId: 'INC-1038',
    rootCause: 'Recurring access policy misconfiguration in deployment pipeline.',
    control: 'Access Control',
    owner: 'Sarah Chen (Lead SecOps)',
    priority: 'CRITICAL',
    status: 'IN_PROGRESS',
    createdDate: '2026-09-28',
    dueDate: '2026-09-30',
    evidence: 'EVD-501: Automated policy scanner finding report',
    verificationNotes: 'Draft SCP under review in staging cloud org.'
  },
  {
    id: 'REM-0031',
    description: 'Lock down PostgreSQL security group and remove public CIDR blocks',
    incidentId: 'INC-1015',
    rootCause: 'Unrestricted security group 0.0.0.0/0 on port 5432.',
    control: 'Data Protection',
    owner: 'Marcus Vance (Senior SecEng)',
    priority: 'CRITICAL',
    status: 'VERIFIED',
    createdDate: '2026-02-02',
    dueDate: '2026-02-03',
    completedDate: '2026-02-02',
    evidence: 'EVD-201: AWS Security Group ingress modification log',
    verificationNotes: 'Port scan verified 0 open ingress listeners from external internet.'
  },
  {
    id: 'REM-0038',
    description: 'Attach centralized CloudTrail data event logging to analytics storage lakes',
    incidentId: 'INC-1030',
    rootCause: 'Logging filter disabled in provisioning template.',
    control: 'Logging & Monitoring',
    owner: 'Elena Rostov (Compliance)',
    priority: 'MEDIUM',
    status: 'COMPLETED',
    createdDate: '2026-03-10',
    dueDate: '2026-03-15',
    completedDate: '2026-03-12',
    evidence: 'EVD-401: CloudTrail configuration manifest',
    verificationNotes: 'Validated 10,000+ synthetic audit events ingested successfully.'
  },
  {
    id: 'REM-1254',
    description: 'Enforce SLSA Level 3 reproducible builds and rotate code-signing & ADFS SAML certificates (EuRePoC #1254)',
    incidentId: 'INC-1254',
    rootCause: 'Compromised build runner injected SUNBURST payload prior to signing.',
    control: 'Vulnerability Management',
    owner: 'Devin Zhao (Principal Architect)',
    priority: 'CRITICAL',
    status: 'VERIFIED',
    createdDate: '2026-10-25',
    dueDate: '2026-10-26',
    completedDate: '2026-10-25',
    evidence: 'EVD-1254A, EVD-1254B: Clean SLSA rebuild & SAML cert rotation log',
    verificationNotes: 'Zero SUNBURST DGA DNS callbacks across 14-day telemetry window.'
  },
  {
    id: 'REM-1319',
    description: 'Enforce phishing-resistant FIDO2 MFA on Citrix gateways & verify offline WORM snapshot recovery (EuRePoC #3196)',
    incidentId: 'INC-1319',
    rootCause: 'Legacy remote access credential lacked MFA protection.',
    control: 'Incident Response',
    owner: 'Sarah Chen (Lead SecOps)',
    priority: 'CRITICAL',
    status: 'VERIFIED',
    createdDate: '2026-10-26',
    dueDate: '2026-10-27',
    completedDate: '2026-10-27',
    evidence: 'EVD-1319A, EVD-1319B: FIDO2 conditional access & clean snapshot integrity log',
    verificationNotes: 'Pharmacy claims gateways restored from clean offline snapshots without ransom payment.'
  },
  {
    id: 'REM-1514',
    description: 'Require dual-party cryptographic signing on satellite/OT management-plane updates (EuRePoC #1514)',
    incidentId: 'INC-1514',
    rootCause: 'Exposed VPN management interface allowed AcidRain wiper distribution.',
    control: 'Incident Response',
    owner: 'Devin Zhao (Principal Architect)',
    priority: 'CRITICAL',
    status: 'VERIFIED',
    createdDate: '2026-10-27',
    dueDate: '2026-10-28',
    completedDate: '2026-10-28',
    evidence: 'EVD-1514A, EVD-1514B: Management VPN ACL & signed firmware recovery proof',
    verificationNotes: 'Terminals reflashed from signed offline golden images; management subnet isolated.'
  }
];

export const INITIAL_EVIDENCE: EvidenceRecord[] = [
  {
    id: 'EVD-101',
    type: 'CONFIGURATION_SNAPSHOT',
    title: 'IAM Policy JSON Export - cicd-deploy-runner-sa',
    source: 'GCP IAM API / Terraform State',
    relatedIncidentId: 'INC-1007',
    relatedControl: 'Access Control',
    relatedFindingId: 'FND-081',
    uploadedAt: '2026-01-14T10:15:00Z',
    status: 'VERIFIED',
    sha256Hash: 'a8b79e2c40ff8719bc42de72d3f9e2b10a59f6cd94e219ba38fe10283c79a1f2',
    description: 'Export of IAM role bindings showing roles/owner bound to the automated service runner.',
    size: '14.2 KB'
  },
  {
    id: 'EVD-201',
    type: 'SECURITY_SCAN',
    title: 'VPC Security Group Drift Report - prod-replica-pg-01',
    source: 'Prisma Cloud CSPM',
    relatedIncidentId: 'INC-1015',
    relatedControl: 'Data Protection',
    relatedFindingId: 'FND-075',
    uploadedAt: '2026-02-02T14:40:00Z',
    status: 'VERIFIED',
    sha256Hash: '4f9920b7c1264eef88219d38c64bb93f18e90aa27845612c98d64821a37c98b4',
    description: 'Continuous network scanner alert capturing security group sg-0994f1 opened to 0.0.0.0/0.',
    size: '28.6 KB'
  },
  {
    id: 'EVD-301',
    type: 'CONFIGURATION_SNAPSHOT',
    title: 'Storage Bucket ACL Snapshot - customer-data-bucket',
    source: 'AWS CLI / S3 API GetBucketAcl',
    relatedIncidentId: 'INC-1024',
    relatedControl: 'Access Control',
    relatedFindingId: 'FND-081',
    uploadedAt: '2026-02-18T12:00:00Z',
    status: 'VERIFIED',
    sha256Hash: '7e14a8219f8b449176dc2278401aa8920bc98374aef17293847291a82910fae1',
    description: 'Raw JSON showing URI "http://acs.amazonaws.com/groups/global/AllUsers" with READ permission granted.',
    size: '8.4 KB'
  },
  {
    id: 'EVD-302',
    type: 'LOG_EXTRACT',
    title: 'CloudTrail Event Trace - PutBucketAcl Invocation',
    source: 'AWS CloudTrail Event History',
    relatedIncidentId: 'INC-1024',
    relatedControl: 'Access Control',
    relatedFindingId: 'FND-081',
    uploadedAt: '2026-02-18T12:35:00Z',
    status: 'VERIFIED',
    sha256Hash: 'bc41908273615fa29048aeb7162983741b6c89104fa8291873491028374829a1',
    description: 'CloudTrail trace revealing pipeline role assumed by Terraform job updating bucket permissions.',
    size: '42.1 KB'
  },
  {
    id: 'EVD-303',
    type: 'REMEDIATION_PROOF',
    title: 'Post-Remediation Verification Scan - customer-data-bucket',
    source: 'Wiz Automated CSPM Policy Check',
    relatedIncidentId: 'INC-1024',
    relatedControl: 'Access Control',
    relatedFindingId: 'FND-081',
    uploadedAt: '2026-02-20T10:45:00Z',
    status: 'VERIFIED',
    sha256Hash: '3948ab1726f5829103847acb29184719283746192847aefbc192837465192837',
    description: 'Clean scan log verifying public access block active and unauthenticated requests return 403 Forbidden.',
    size: '19.5 KB'
  },
  {
    id: 'EVD-401',
    type: 'CONFIGURATION_SNAPSHOT',
    title: 'CloudTrail Logging Trail Audit Manifest',
    source: 'AWS Organizations CloudTrail API',
    relatedIncidentId: 'INC-1030',
    relatedControl: 'Logging & Monitoring',
    relatedFindingId: 'FND-063',
    uploadedAt: '2026-03-11T09:00:00Z',
    status: 'VERIFIED',
    sha256Hash: '918273645aebcf918273645aebcf918273645aebcf918273645aebcf91827364',
    description: 'Updated CloudTrail trail configuration including S3 data-event logging for all production buckets.',
    size: '12.8 KB'
  },
  {
    id: 'EVD-501',
    type: 'SECURITY_SCAN',
    title: 'Public Access Alert - customer-reports-bucket',
    source: 'Cloud Security Scanner Automated Daemon',
    relatedIncidentId: 'INC-1038',
    relatedControl: 'Access Control',
    relatedFindingId: 'FND-082',
    uploadedAt: '2026-09-28T21:15:00Z',
    status: 'PENDING_REVIEW',
    sha256Hash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    description: 'Scanner detected customer reports export folder accessible via public URL without bearer token.',
    size: '16.4 KB'
  },
  {
    id: 'EVD-1254A',
    type: 'LOG_EXTRACT',
    title: 'EuRePoC #1254 Supply-Chain SUNBURST Binary & SAML Provenance Trace',
    source: 'EuRePoC v1.3 Telemetry & SLSA Attestation',
    relatedIncidentId: 'INC-1254',
    relatedControl: 'Vulnerability Management',
    relatedFindingId: 'FND-1254',
    uploadedAt: '2026-10-25T14:00:00Z',
    status: 'VERIFIED',
    sha256Hash: '9c8b7a6f5e4d3c2b1a098f7e6d5c4b3a29182736455463728190abcdef123456',
    description: 'Cryptographic hash verification & DNS sinkhole proof closing SolarWinds supply-chain vector.',
    size: '31.8 KB'
  },
  {
    id: 'EVD-1319A',
    type: 'REMEDIATION_PROOF',
    title: 'EuRePoC #3196 BlackCat Containment & Immutable Snapshot Restoration Audit',
    source: 'CrowdStrike EDR & Veeam WORM Audit',
    relatedIncidentId: 'INC-1319',
    relatedControl: 'Incident Response',
    relatedFindingId: 'FND-1319',
    uploadedAt: '2026-10-26T16:30:00Z',
    status: 'VERIFIED',
    sha256Hash: '4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
    description: 'Verified Citrix FIDO2 MFA enforcement, double krbtgt reset, and clean snapshot recovery.',
    size: '48.2 KB'
  },
  {
    id: 'EVD-1514A',
    type: 'SECURITY_SCAN',
    title: 'EuRePoC #1514 AcidRain Wiper Containment & Firmware Reflash Verification',
    source: 'OT Management Enclave Audit',
    relatedIncidentId: 'INC-1514',
    relatedControl: 'Incident Response',
    relatedFindingId: 'FND-1514',
    uploadedAt: '2026-10-27T13:00:00Z',
    status: 'VERIFIED',
    sha256Hash: '7f8e9d0c1b2a39485766554433221100ffeeddccbbaa99887766554433221100',
    description: 'Management VPN isolation and signed golden firmware verification closing AcidRain wipe vector.',
    size: '22.9 KB'
  }
];

export const INITIAL_TIMELINE: TimelineEvent[] = [
  {
    id: 'TL-01',
    date: 'Jan 14, 2026',
    title: 'Incident INC-1007: Excessive IAM Permissions Discovered',
    type: 'INCIDENT',
    description: 'CI/CD pipeline was granted broad administrative privileges during initial automation deployment.',
    relatedId: 'INC-1007',
    severity: 'HIGH',
    highlightText: 'First observed occurrence of IAM privilege drift in automation pipelines.'
  },
  {
    id: 'TL-02',
    date: 'Feb 02, 2026',
    title: 'Incident INC-1015: Public Database Exposure Remediation',
    type: 'REMEDIATION',
    description: 'Staging port 5432 exposure remediated within 2 hours. Bastion host enforced.',
    relatedId: 'INC-1015',
    severity: 'CRITICAL',
    highlightText: 'Network security guardrails deployed; zero packet loss recorded.'
  },
  {
    id: 'TL-03',
    date: 'Feb 18, 2026',
    title: 'Incident INC-1024: Public Cloud Storage Exposure',
    type: 'INCIDENT',
    description: 'Production bucket customer-data-bucket discovered with public read ACL.',
    relatedId: 'INC-1024',
    severity: 'HIGH',
    highlightText: 'Root cause identified: Incorrect access policy configuration in cloud template.'
  },
  {
    id: 'TL-04',
    date: 'Feb 20, 2026',
    title: 'Remediation REM-0042 Committed to Hindsight Memory',
    type: 'REMEDIATION',
    description: 'Public access removed, IAM policy reviewed, and preventive monitoring enabled.',
    relatedId: 'MEM-1024',
    highlightText: 'Hindsight preserved remediation sequence & evidence proof for future investigations.'
  },
  {
    id: 'TL-05',
    date: 'Apr 12, 2026',
    title: 'AI Detects Recurring Pattern: Access Control Drift',
    type: 'PATTERN_DETECTED',
    description: 'Memory Forge correlated repeated IAM and storage policy anomalies across 8 historical incidents.',
    highlightText: 'System flagged Access Control as high-frequency drift zone across CI/CD scripts.'
  },
  {
    id: 'TL-06',
    date: 'May 04, 2026',
    title: 'Preventive Control Added: SCP & Pre-commit Linting',
    type: 'CONTROL_ADDED',
    description: 'Security team codified automated block-public-access into root cloud organizational policy.',
    relatedId: 'ctrl-ac',
    highlightText: 'Organizational learning converted historical incident knowledge into preventive defense.'
  },
  {
    id: 'TL-07',
    date: 'Jun 19, 2026',
    title: 'SOC 2 Type II Audit Assistant Verification',
    type: 'AUDIT_VERIFIED',
    description: 'Auditor queried Access Control evidence chain; 23 linked artifacts validated with zero manual pull.',
    highlightText: 'Audit readiness score increased from 61% to 84%.'
  },
  {
    id: 'TL-08',
    date: 'Sep 28, 2026',
    title: 'Incident INC-1038: Historical Recall Injected',
    type: 'INCIDENT',
    description: 'New storage exposure triggers 92% semantic match against INC-1024; remediation recommended instantly.',
    relatedId: 'INC-1038',
    severity: 'HIGH',
    highlightText: 'Investigation accelerated from 4.2 hours to 90 seconds using Hindsight memory.'
  },
  {
    id: 'TL-09',
    date: 'Nov 01, 2026',
    title: 'EuRePoC v1.3 Global & Dyadic Incident Corpus Integrated (+8 Verified Playbooks)',
    type: 'CONTROL_ADDED',
    description: 'Ingested real-world EuRePoC supply-chain (#1254), double-extortion ransomware (#3196, #2346), wiper (#1514, #4163), kernel APT34 (#3924), hack-and-leak (#1937), and DDoS (#1924) solutions into Hindsight.',
    relatedId: 'MEM-1319',
    severity: 'CRITICAL',
    highlightText: 'ML Engine v3.0 calibrated across 15,293 labeled incidents with 87.1% Top-1 / 97.8% Top-3 validation accuracy.'
  }
];

export const INITIAL_POSTMORTEMS: PostMortem[] = [
  {
    id: 'PM-1024',
    incidentId: 'INC-1024',
    title: 'Post-Mortem: Public Cloud Storage Exposure (customer-data-bucket)',
    summary: 'On February 18, 2026, an automated cloud security scan identified public read accessibility on customer-data-bucket. Immediate containment revoked public read privileges within 18 minutes. Comprehensive investigation determined an inherited IAM template failed to enforce block public access.',
    timeline: [
      { time: '2026-02-18 11:45 UTC', event: 'Cloud Security Scanner triggered automated alert on bucket customer-data-bucket' },
      { time: '2026-02-18 11:58 UTC', event: 'SecOps analyst Alex Rivera confirmed public object readable over HTTPS' },
      { time: '2026-02-18 12:03 UTC', event: 'Public access removed via emergency AWS CLI bucket-policy override' },
      { time: '2026-02-18 14:30 UTC', event: 'CloudTrail log review traced policy change to automated CI runner execution' },
      { time: '2026-02-20 10:30 UTC', event: 'Verification scan passed; Hindsight memory MEM-1024 generated and committed' }
    ],
    rootCause: 'Incorrect access policy configuration exposed the storage bucket to public read access. CI/CD pipeline template did not set block_public_acls = true.',
    impact: 'Storage bucket was publicly accessible for approximately 2 hours. Access logs confirmed zero external downloads of sensitive PII; only healthcheck objects accessed.',
    detection: 'Automated CSPM scanner detected misconfiguration within 12 minutes of deployment.',
    response: 'Mean time to acknowledge (MTTA): 13 minutes. Mean time to remediate (MTTR): 18 minutes.',
    remediation: [
      'Removed public read ACL from customer-data-bucket',
      'Audited all 42 cloud storage buckets in production AWS organization',
      'Configured account-wide Block Public Access setting'
    ],
    lessonsLearned: [
      'Organizational guardrails are superior to developer-dependent IaC parameters.',
      'Hindsight memory retention provides immediate recall for identical future incidents.'
    ],
    preventiveActions: [
      'Implement AWS Service Control Policy (SCP) forbidding disabling Block Public Access',
      'Add pre-commit hook scanning Terraform modules for public access definitions'
    ],
    evidenceIds: ['EVD-301', 'EVD-302', 'EVD-303'],
    relatedHistoricalIncidents: ['INC-1007', 'INC-1015'],
    committedToHindsight: true,
    createdAt: '2026-02-21T14:00:00Z'
  }
];
