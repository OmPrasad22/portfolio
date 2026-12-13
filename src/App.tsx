import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Terminal,
  Cloud,
  Server,
  ShieldCheck,
  Activity,
  Database,
  Network,
  GitBranch,
  Headphones,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  FolderGit2,
  ChevronUp,
  Menu,
  X,
  Search,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  FileCode2,
  Layers,
  Cpu,
  ArrowUpRight,
  SlidersHorizontal,
  BookOpen,
  FileText,
  Lock,
  RefreshCw,
  Eye
} from 'lucide-react';

// ============================================================================
// 1. STRICT TYPESCRIPT SCHEMAS (Mirroring src/types/portfolio.ts)
// ============================================================================

export type SkillCategory =
  | 'Operating Systems'
  | 'Cloud Platforms'
  | 'DevOps Tools'
  | 'Automation & Scripting'
  | 'Monitoring & Logging'
  | 'Databases'
  | 'Networking'
  | 'Version Control'
  | 'Application Support';

export interface ProfileMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  designation: string;
  rotatingRoles: string[];
  introduction: string;
  aboutExtended: string;
  availabilityStatus: string;
  location: string;
  yearsExperience: string;
  metrics: ProfileMetric[];
  profileImage: string;
  resume: string;
  resumeFilename: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  proficiency?: number; // Optional: omitted on select skills to prevent misleading percentages
  yearsOfExperience?: number; // Optional
  order: number;
  visible: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  location: string;
  companyLogo: string;
  summary: string;
  responsibilities: string[];
  keyContributions: string[];
  technologies: string[];
  order: number;
  visible: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  thumbnail: string;
  shortDescription: string;
  detailedDescription: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl: string;
  liveUrl?: string;
  category: string;
  featured: boolean;
  order: number;
  visible: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  badgeImage: string;
  description: string;
  credentialId?: string;
  verificationUrl?: string;
  order: number;
  visible: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  startYear: string;
  graduationYear: string;
  grade: string;
  description?: string;
  institutionLogo?: string;
  order: number;
  visible: boolean;
}

export interface SocialLinksData {
  email: string;
  linkedin: string;
  github: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface WebsiteSettingsData {
  siteTitle: string;
  siteDescription: string;
  brandLogoText: string;
  favicon: string;
  ogImage: string;
  navigation: NavItemConfig[];
  sectionVisibility: {
    skills: boolean;
    experience: boolean;
    projects: boolean;
    achievements: boolean;
    education: boolean;
  };
  footerSummary: string;
  footerCtaTitle: string;
  footerCtaSubtitle: string;
  copyrightText: string;
  cmsRepoUrl: string;
  cmsDashboardUrl: string;
  dataVersion: string;
}

export interface PortfolioBundle {
  profile: ProfileData;
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  education: EducationItem[];
  socialLinks: SocialLinksData;
  settings: WebsiteSettingsData;
}

// ============================================================================
// 2. CENTRALIZED JSON DATA LAYER (Mirroring public/data/*.json)
// ============================================================================

const CENTRALIZED_JSON_STORE: PortfolioBundle = {
  profile: {
    name: 'Om Prasad',
    designation: 'Assistant Systems Engineer',
    rotatingRoles: [
      'Site Reliability Engineer',
      'Linux (RHEL)',
      'Oracle SQL',
      'Unix (HP-Unix)',
      'Production Support Engineer',
      'Task Automation'
    ],
    introduction:
      'Ensuring seamless application operations, troubleshooting critical production issues, maintaining system reliability, and delivering efficient incident resolution within strict SLAs.',
    aboutExtended:
      'Assistant System Engineer at TCS with 2 years of experience in production / application support for SBI\'s TCS BaNCS Core Banking Solution, skilled in Linux, SQL, PL/SQL, Shell scripting, Python, Oracle DB, Autosys, incident management, troubleshooting, log analysis, RCA, and automation, with a strong interest in DevOps operations, and process improvement.',
    availabilityStatus: 'Available for Site Reliability Engineer',
    location: 'Mumbai, India · Remote / Hybrid',
    yearsExperience: '2 Years',
    metrics: [
      {
        label: 'Production Uptime',
        value: '99.99%',
        detail: 'Sustained across all sites'
      },
      {
        label: 'Mean Time to Recovery',
        value: '< 11m',
        detail: 'Reduced by 64% via automated runbooks'
      },
      {
        label: 'Managed Workloads',
        value: '55+',
        detail: 'Production services & Batch Jobs'
      }
    ],
    profileImage: '/assets/profile.png',
    resume: '/documents/resume.pdf',
    resumeFilename: 'Om_Prasad_Resume.pdf'
  },

  skills: [
    // 1. Operating Systems
    {
      id: 'sk-linux-rhel',
      name: 'Red Hat Enterprise Linux (RHEL)',
      category: 'Operating Systems',
      icon: 'terminal',
      proficiency: 89,
      yearsOfExperience: 2,
      order: 1,
      visible: true
    },
    {
      id: 'sk-ubuntu-debian',
      name: 'Unix (HP-Unix)',
      category: 'Operating Systems',
      icon: 'terminal',
      proficiency: 90,
      yearsOfExperience: 2,
      order: 2,
      visible: true
    },
    {
      id: 'sk-kernel-tuning',
      name: 'Linux Kernel & systemd Tuning',
      category: 'Operating Systems',
      icon: 'cpu',
      proficiency: 83,
      yearsOfExperience: 2,
      order: 3,
      visible: true
    },

    // 2. Cloud Platforms
    {
      id: 'sk-aws',
      name: 'Meghdoot',
      category: 'Cloud Platforms',
      icon: 'cloud',
      proficiency: 80,
      yearsOfExperience: 2,
      order: 4,
      visible: true
    },
    {
      id: 'sk-gcp',
      name: 'Google Cloud Platform (GKE, Cloud Run)',
      category: 'Cloud Platforms',
      icon: 'cloud',
      proficiency: 84,
      yearsOfExperience: 3,
      order: 5,
      visible: false
    },
    {
      id: 'sk-azure',
      name: 'Microsoft Azure (AKS, Virtual Networks)',
      category: 'Cloud Platforms',
      icon: 'cloud',
      yearsOfExperience: 2,
      order: 6,
      visible: false
    },

    // 3. DevOps Tools
    {
      id: 'sk-kubernetes',
      name: 'Kubernetes & Helm',
      category: 'DevOps Tools',
      icon: 'layers',
      proficiency: 95,
      yearsOfExperience: 5,
      order: 7,
      visible: false
    },
    {
      id: 'sk-docker',
      name: 'Docker & Containerd',
      category: 'DevOps Tools',
      icon: 'server',
      proficiency: 96,
      yearsOfExperience: 6,
      order: 8,
      visible: false
    },
    {
      id: 'sk-argocd',
      name: 'ArgoCD & GitOps Workflows',
      category: 'DevOps Tools',
      icon: 'git-branch',
      proficiency: 90,
      yearsOfExperience: 4,
      order: 9,
      visible: false
    },

    // 4. Automation & Scripting
    {
      id: 'sk-terraform',
      name: 'Shell/Bash Scripting',
      category: 'Automation & Scripting',
      icon: 'file-code',
      proficiency: 91,
      yearsOfExperience: 2,
      order: 10,
      visible: true
    },
    {
      id: 'sk-python',
      name: 'Python',
      category: 'Automation & Scripting',
      icon: 'terminal',
      proficiency: 90,
      yearsOfExperience: 2,
      order: 11,
      visible: true
    },
    {
      id: 'sk-bash-ansible',
      name: 'Bash & Ansible Playbooks',
      category: 'Automation & Scripting',
      icon: 'terminal',
      proficiency: 93,
      yearsOfExperience: 6,
      order: 12,
      visible: false
    },

    // 5. Monitoring & Logging
    {
      id: 'sk-prometheus-grafana',
      name: 'Prometheus & Grafana',
      category: 'Monitoring & Logging',
      icon: 'activity',
      proficiency: 87,
      yearsOfExperience: 2,
      order: 13,
      visible: true
    },
    {
      id: 'sk-elk-loki',
      name: 'OpenSearch / ELK & Grafana Loki',
      category: 'Monitoring & Logging',
      icon: 'activity',
      proficiency: 89,
      yearsOfExperience: 4,
      order: 14,
      visible: false
    },
    {
      id: 'sk-otel',
      name: 'OpenTelemetry & Jaeger Tracing',
      category: 'Monitoring & Logging',
      icon: 'activity',
      yearsOfExperience: 3,
      order: 15,
      visible: false
    },

    // 6. Databases
    {
      id: 'sk-postgres',
      name: 'Oracle SQL',
      category: 'Databases',
      icon: 'database',
      proficiency: 90,
      yearsOfExperience: 2,
      order: 16,
      visible: true
    },
    {
      id: 'sk-redis',
      name: 'Redis Cluster & Sentinel',
      category: 'Databases',
      icon: 'database',
      proficiency: 88,
      yearsOfExperience: 4,
      order: 17,
      visible: false
    },
    {
      id: 'sk-mongodb',
      name: 'MongoDB Atlas & Replica Sets',
      category: 'Databases',
      icon: 'database',
      yearsOfExperience: 3,
      order: 18,
      visible: false
    },

    // 7. Networking
    {
      id: 'sk-dns-tls',
      name: 'DNS, HTTPS, SFTP',
      category: 'Networking',
      icon: 'network',
      proficiency: 88,
      yearsOfExperience: 5,
      order: 19,
      visible: true
    },
    {
      id: 'sk-nginx-envoy',
      name: 'NGINX, Envoy & AWS ALB/NLB',
      category: 'Networking',
      icon: 'network',
      proficiency: 93,
      yearsOfExperience: 6,
      order: 20,
      visible: false
    },

    // 8. Version Control
    {
      id: 'sk-github-actions',
      name: 'Git, GitHub Enterprise & GitHub Actions',
      category: 'Version Control',
      icon: 'git-branch',
      proficiency: 96,
      yearsOfExperience: 6,
      order: 21,
      visible: false
    },
    {
      id: 'sk-gitlab',
      name: 'GitLab CI/CD & Container Registry',
      category: 'Version Control',
      icon: 'git-branch',
      yearsOfExperience: 4,
      order: 22,
      visible: false
    },

    // 9. Application Support
    {
      id: 'sk-incident-sre',
      name: 'L2/L3 Incident Triage, RCA & ITIL v4',
      category: 'Application Support',
      icon: 'headphones',
      proficiency: 88,
      yearsOfExperience: 2,
      order: 23,
      visible: true
    },
    {
      id: 'sk-slo-chaos',
      name: 'SLO/Error Budget Engineering & Chaos Testing',
      category: 'Application Support',
      icon: 'shield',
      proficiency: 90,
      yearsOfExperience: 2,
      order: 24,
      visible: true
    }
  ],

  experience: [
    {
      id: 'exp-nexacloud',
      company: 'Tata Consultancy Services',
      role: 'Production / Application Support Engineer',
      employmentType: 'Full-time',
      startDate: '2025-01',
      endDate: 'Present',
      location: 'Navi Mumbai, India',
      companyLogo: 'nexacloud',
      summary:
        'L2 Production & Application Support Engineer for SBI Core Banking (TCS BaNCS), driving SLA-compliant incident resolution, SQL/PL-SQL debugging, and operational automation.',
      responsibilities: [
        'L2 Application Support: Managed SBI Core Banking operations and resolved tickets within strict SLAs.',
        'SQL & PL/SQL Debugging: Investigated transaction failures, data discrepancies, and financial data integrity.',
        'Log & Error Analysis: Analyzed Linux/Unix logs, identified root causes, and prepared RCA reports.',
        'Daily Operations & Validation: Performed health checks, release sanity checks, and EOD validations.'
      ],
      keyContributions: [
        'Reduced Mean Time to Recovery (MTTR) by 64% (from 31 mins to 11 mins) by building event-driven Python/Shell self-healing runbooks.',
        'Automated daily EOD batch validations and health checks across Linux/HP-Unix servers, cutting manual verification effort by 70%.',
        'Improved incident triage turnaround by standardizing log analysis patterns and RCA documentation for recurring core banking alerts.'
      ],
      technologies: ['Linux (RHEL)', 'Shell Scripting', 'SLAs Manage', 'ITIL v4.0', 'Unix (HP-Unix)', 'Autosys', 'Python', 'Oracle SQL'],
      order: 1,
      visible: true
    },
    {
      id: 'exp-stratosphere',
      company: 'StratoSphere Technologies',
      role: 'Cloud & L2/L3 Production Support Engineer',
      employmentType: 'Full-time',
      startDate: '2021-01',
      endDate: '2023-03',
      location: 'Bengaluru, India',
      companyLogo: 'stratosphere',
      summary:
        'Managed 24/7 enterprise SaaS production environments, database high availability, and CI/CD release automation.',
      responsibilities: [
        'Owned L2/L3 production triage for high-volume B2B APIs handling 14,000+ requests per second during peak business hours.',
        'Administered RHEL Linux fleets, NGINX ingress controllers, and PostgreSQL streaming replication clusters.',
        'Partnered with core backend teams to resolve JVM memory leaks, connection pool exhaustion, and slow SQL queries.'
      ],
      keyContributions: [
        'Achieved 99.97% annual platform availability across 18 consecutive months with zero P1 SLA breaches.',
        'Automated repetitive L2 operational tickets using Ansible & Bash, eliminating 18+ hours of weekly manual engineering toil.',
        'Built unified SLO dashboards in Grafana that reduced false-positive PagerDuty alerts by 52%.'
      ],
      technologies: ['RHEL Linux', 'AWS', 'Docker', 'Ansible', 'NGINX', 'PostgreSQL', 'Redis', 'ELK Stack'],
      order: 2,
      visible: false
    },
    {
      id: 'exp-veridian',
      company: 'Sun Web Service',
      role: 'Systems & Infrastructure Associate',
      employmentType: 'Internship',
      startDate: '2024-07',
      endDate: '2024-12',
      location: 'Kolkata, India',
      companyLogo: 'veridian',
      summary:
        'Managed 24/7 production environments and database high availability.',
      responsibilities: [
        'Application Monitoring & L1 Support: Monitored web applications, performed Linux server health checks, and handled initial incident troubleshooting.',
        'Runbooks & SOPs: Created troubleshooting runbooks, documented SOPs, and prepared daily support reports.'
      ],
      keyContributions: [
        'Standardized CIS benchmark hardening via Bash scripts across 120+ Linux servers, cutting audit remediation time by 70%.',
        'Implemented automated SSL/TLS certificate expiry monitoring, completely eliminating certificate-related outages.'
      ],
      technologies: ['Linux', 'Bash', 'Networking', 'Grafana'],
      order: 3,
      visible: true
    }
  ],

  projects: [
    {
      id: 'proj-k8s-selfheal',
      title: 'AegisK8s — Autonomous Incident Remediation Engine',
      thumbnail: 'aegis',
      shortDescription:
        'Event-driven Kubernetes remediation controller that listens to Prometheus Alertmanager webhooks and executes safe, audited auto-healing playbooks.',
      detailedDescription:
        'AegisK8s bridges observability and automated L2/L3 operations. When critical anomalies such as OOMKill loops, thread-pool deadlocks, or degraded upstream connections trigger Alertmanager webhooks, AegisK8s validates blast-radius guardrails, captures diagnostic heap/thread dumps to S3, performs targeted pod recycling or traffic shifting, and posts structured RCA timelines to Slack.',
      technologies: ['Go', 'Kubernetes API', 'Prometheus', 'AWS S3', 'Helm', 'OpenTelemetry'],
      keyFeatures: [
        'Policy-driven circuit breakers preventing cascading restarts during regional outages',
        'Automatic pre-restart capture of pprof profiles, thread dumps, and container logs',
        'Immutable JSON audit trail committed for compliance and post-mortem review',
        'Native Helm chart with RBAC least-privilege manifests'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/aegis-k8s-remediator',
      liveUrl: 'https://aegis-docs.aaravmehta.dev',
      category: 'Observability & SRE',
      featured: true,
      order: 1,
      visible: true
    },
    {
      id: 'proj-multi-region-iac',
      title: 'TerraGrid — Multi-Region AWS EKS Landing Zone',
      thumbnail: 'terragrid',
      shortDescription:
        'Production-grade modular Terraform blueprint provisioning active-active AWS EKS clusters with Cilium eBPF networking, Karpenter, and ArgoCD.',
      detailedDescription:
        'TerraGrid codifies an enterprise-ready cloud foundation in Terraform. Designed for zero-trust security and rapid disaster recovery, it provisions isolated VPC tiers, Transit Gateway peering, IRSA-scoped IAM roles, KMS envelope encryption, and bootstraps ArgoCD app-of-apps immediately post-apply.',
      technologies: ['Terraform', 'AWS EKS', 'Cilium eBPF', 'Karpenter', 'ArgoCD', 'GitHub Actions'],
      keyFeatures: [
        'Sub-18 minute full cluster bootstrap from bare AWS account to GitOps readiness',
        'Cilium eBPF host-routing and Hubble network flow observability out of the box',
        'Automated drift detection and Checkov/tfsec policy scanning in GitHub Actions',
        'Multi-AZ Spot + On-Demand capacity balancing via Karpenter'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/terragrid-eks-blueprint',
      liveUrl: 'https://terragrid.aaravmehta.dev',
      category: 'Cloud & Infrastructure',
      featured: true,
      order: 2,
      visible: true
    },
    {
      id: 'proj-slo-pulse',
      title: 'PulseSLO — Error Budget & Burn-Rate Calculator',
      thumbnail: 'pulseslo',
      shortDescription:
        'High-precision SLO telemetry exporter and multi-window burn-rate alerting generator for Prometheus and Thanos.',
      detailedDescription:
        'PulseSLO eliminates static threshold alert fatigue by translating service-level objectives into Google SRE multi-window, multi-burn-rate Prometheus recording and alerting rules. Includes a real-time error budget burn simulator for release engineering teams.',
      technologies: ['Python', 'Prometheus', 'Thanos', 'Grafana', 'Docker', 'YAML'],
      keyFeatures: [
        'Generates 1h/5m fast-burn and 6h/30m slow-burn alert rules from concise YAML specs',
        'Live Grafana JSON dashboard provisioning for executive SLA reporting',
        'Webhook integration to freeze non-critical CI/CD deployments when error budget < 10%'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/pulseslo-engine',
      category: 'Observability & SRE',
      featured: true,
      order: 3,
      visible: true
    },
    {
      id: 'proj-pg-failover',
      title: 'SentinelPG — Zero-Data-Loss PostgreSQL HA Lab',
      thumbnail: 'sentinelpg',
      shortDescription:
        'Automated Patroni, etcd, and HAProxy PostgreSQL high-availability topology with chaos fault-injection testing.',
      detailedDescription:
        'An automated testing and reference architecture for stateful PostgreSQL workloads on Linux. Simulates primary node crashes, network partitions, and disk saturation while verifying sub-6-second automatic leader election and PgBouncer connection draining.',
      technologies: ['PostgreSQL', 'Patroni', 'etcd', 'HAProxy', 'Ansible', 'Bash'],
      keyFeatures: [
        'Automated failover verification with RPO=0 synchronous replication mode',
        'Point-in-Time Recovery (PITR) continuous WAL archiving via pgBackRest',
        'Chaos test harness validating client retry resilience under split-brain scenarios'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/sentinel-pg-ha',
      category: 'Cloud & Infrastructure',
      featured: false,
      order: 4,
      visible: false
    },
    {
      id: 'proj-gitops-cms',
      title: 'GitOps Portfolio & Pages CMS Starter',
      thumbnail: 'gitopscms',
      shortDescription:
        'Zero-backend static portfolio engine driven by centralized JSON schemas, Pages CMS GitHub commits, and automated GitHub Pages CI/CD.',
      detailedDescription:
        'Engineered to demonstrate secure, serverless content management without exposed API tokens or external databases. Every content mutation via Pages CMS creates an atomic Git commit that triggers GitHub Actions validation, build, and deployment to GitHub Pages.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Pages CMS', 'GitHub Actions', 'JSON Schema'],
      keyFeatures: [
        '100% static build with strict runtime schema validation and asset path resolution',
        'GitHub OAuth-authenticated editing via Pages CMS with zero exposed frontend secrets',
        'Atomic Git history and instant rollback for all portfolio content and PDF resumes'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/gitops-pagescms-portfolio',
      liveUrl: 'https://aaravmehta-sre.github.io',
      category: 'Automation & CI/CD',
      featured: false,
      order: 5,
      visible: false
    },
    {
      id: 'proj-netprobe',
      title: 'NetProbe CLI — L4/L7 Latency & TLS Diagnostics',
      thumbnail: 'netprobe',
      shortDescription:
        'Single-binary Linux diagnostic utility measuring DNS lookup, TCP handshake, TLS negotiation, and TTFB percentiles during live incidents.',
      detailedDescription:
        'Built for L2/L3 support engineers troubleshooting intermittent microservice latency spikes. NetProbe breaks down every phase of network transport across internal Kubernetes services and external payment gateways, outputting structured JSON for instant log correlation.',
      technologies: ['Go', 'Linux Networking', 'TLS/mTLS', 'DNS', 'CLI'],
      keyFeatures: [
        'Phase-by-phase breakdown: DNS, TCP SYN, TLS 1.3 handshake, and HTTP TTFB',
        'X.509 certificate chain validation and SAN expiry warnings',
        'Zero external runtime dependencies for drop-in use inside minimal distroless containers'
      ],
      githubUrl: 'https://github.com/aaravmehta-sre/netprobe-cli',
      category: 'Developer Tooling',
      featured: false,
      order: 6,
      visible: false
    }
  ],

  achievements: [
    {
      id: 'ach-aws-sap',
      title: 'AWS Certified Solutions Architect – Professional',
      organization: 'Amazon Web Services (AWS)',
      date: '2024-08',
      badgeImage: 'aws-sap',
      description:
        'Validated advanced expertise in designing distributed, fault-tolerant multi-account AWS architectures, hybrid networking, and cost-optimized enterprise migrations.',
      credentialId: 'AWS-SAP-9482710',
      verificationUrl: 'https://aws.amazon.com/verification',
      order: 1,
      visible: true
    },
    {
      id: 'ach-cka',
      title: 'Certified Kubernetes Administrator (CKA)',
      organization: 'Cloud Native Computing Foundation (CNCF)',
      date: '2023-11',
      badgeImage: 'cncf-cka',
      description:
        'Demonstrated hands-on proficiency in Kubernetes cluster architecture, RBAC security hardening, CNI networking, etcd backup/restore, and live cluster troubleshooting.',
      credentialId: 'LF-CKA-2023-88412',
      verificationUrl: 'https://www.cncf.io/certification/cka/',
      order: 2,
      visible: true
    },
    {
      id: 'ach-terraform',
      title: 'HashiCorp Certified: Terraform Associate (003)',
      organization: 'HashiCorp',
      date: '2023-05',
      badgeImage: 'hashicorp-tf',
      description:
        'Certified in Infrastructure as Code best practices, remote state locking, modular provisioning, and multi-cloud lifecycle automation.',
      credentialId: 'HC-TF-003-51920',
      verificationUrl: 'https://www.credly.com',
      order: 3,
      visible: true
    },
    {
      id: 'ach-sre-excellence',
      title: 'Zero-Downtime Peak Scale Excellence Award',
      organization: 'NexaCloud Financial Systems',
      date: '2024-12',
      badgeImage: 'award-sla',
      description:
        'Awarded for leading infrastructure readiness and automated chaos resilience ahead of annual peak transaction volume (3.4x baseline traffic) with 100% uptime.',
      credentialId: 'NEXA-OPS-2024-Q4',
      order: 4,
      visible: true
    }
  ],

  education: [
    {
      id: 'edu-be-cs',
      degree: 'Master of Computer Applications',
      institution: 'Chandigarh University',
      university: 'Chandigarh University',
      startYear: '2025',
      graduationYear: '2027',
      grade: '8.0 / 10.0 SGPA',
      description:
        'Specialized in Cloud, DevOps operations',
      order: 1,
      visible: true
    },
    {
      id: 'edu-hsc',
      degree: 'B.Sc. in Computer Science',
      institution: 'Barrackpore Rastraguru Surendranath College',
      university: 'West Bengal State University',
      startYear: '2021',
      graduationYear: '2024',
      grade: '9.02 / 10.0 CGPA',
      description:
        'Core focus on OS, Computer Networks, DBMS, Computer Fundamentals',
      order: 2,
      visible: true
    }
  ],

  socialLinks: {
    email: 'prasad.om.work@gmail.com',
    linkedin: 'https://www.linkedin.com/in/om-prasad-5b427523b/',
    github: 'https://github.com/OmPrasad22'
  },

  settings: {
    siteTitle: 'Om Prasad | Site Reliability Engineer',
    siteDescription:
      'Personal engineering portfolio of Om Prasad — SRE, and L2 Production Support Engineer.',
    brandLogoText: 'OM.PRASAD',
    favicon: '/assets/profile/favicon.svg',
    ogImage: '/assets/profile/og-cover.svg',
    navigation: [
      { id: 'nav-home', label: 'Home', href: '#home', visible: true },
      { id: 'nav-about', label: 'About', href: '#about', visible: true },
      { id: 'nav-skills', label: 'Skills', href: '#skills', visible: true },
      { id: 'nav-experience', label: 'Experience', href: '#experience', visible: true },
      { id: 'nav-projects', label: 'Projects', href: '#projects', visible: true },
      { id: 'nav-achievements', label: 'Achievements', href: '#achievements', visible: true },
      { id: 'nav-education', label: 'Education', href: '#education', visible: true },
      { id: 'nav-contact', label: 'Contact', href: '#contact', visible: true }
    ],
    sectionVisibility: {
      skills: true,
      experience: true,
      projects: true,
      achievements: true,
      education: true
    },
    footerSummary:
      'Production/Application Support Engineer | Linux | SQL/PLSQL | Python',
    footerCtaTitle: "Let's Engineer Reliable Systems Together",
    footerCtaSubtitle:
      'Open to SRE and Production / Application Support Engineer opportunities. Reach out directly via email or connect on LinkedIn.',
    copyrightText: '© 2026 Om Prasad. Engineered with static JSON & Pages CMS GitOps.',
    cmsRepoUrl: 'https://github.com/OmPrasad22/portfolio',
    cmsDashboardUrl: 'https://app.pagescms.org',
    dataVersion: '2026.12.10'
  }
};

// ============================================================================
// 3. RUNTIME VALIDATION & DATA LOADER (Mirroring src/utils/dataLoader.ts)
// ============================================================================

/**
 * Resolves asset paths cleanly across root domains and GitHub Pages subpaths
 * (e.g., https://username.github.io/repo-name/assets/...)
 */
function resolveRepositoryAssetPath(path: string, version?: string): string {
  if (!path) return '';
  if (/^(https?:|mailto:|data:|blob:)/i.test(path)) return path;

  let base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';

  if (typeof window !== 'undefined') {
    const baseEl = document.querySelector('base');
    const customWindowBase = (window as unknown as { __BASE_URL__?: string }).__BASE_URL__;
    if (baseEl?.getAttribute('href')) {
      base = baseEl.getAttribute('href') || base;
    } else if (customWindowBase) {
      base = customWindowBase;
    }
  }

  const normalizedBase = base === '/' ? '' : base.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullPath = `${normalizedBase}${normalizedPath}`;

  return version ? `${fullPath}?v=${encodeURIComponent(version)}` : fullPath;
}

/**
 * Validates and normalizes JSON payloads (mirroring Zod schema validation),
 * filtering hidden items (`visible: false`) and sorting by `order`.
 */
function normalizePortfolioData(raw: PortfolioBundle): PortfolioBundle {
  const safeSort = <T extends { order: number; visible: boolean }>(items: T[]): T[] =>
    [...items]
      .filter((item) => item && item.visible !== false)
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  return {
    profile: {
      ...raw.profile,
      rotatingRoles:
        Array.isArray(raw.profile.rotatingRoles) && raw.profile.rotatingRoles.length > 0
          ? raw.profile.rotatingRoles
          : [raw.profile.designation]
    },
    skills: safeSort(raw.skills || []),
    experience: safeSort(raw.experience || []),
    projects: safeSort(raw.projects || []),
    achievements: safeSort(raw.achievements || []),
    education: safeSort(raw.education || []),
    socialLinks: {
      email: raw.socialLinks?.email || '',
      linkedin: raw.socialLinks?.linkedin || '',
      github: raw.socialLinks?.github || ''
    },
    settings: {
      ...raw.settings,
      navigation: (raw.settings?.navigation || []).filter((n) => n.visible !== false)
    }
  };
}

/**
 * Hybrid Data Loader:
 * Attempts to fetch `/data/*.json` with cache-busting versioning on deployed GitHub Pages,
 * gracefully falling back to the bundled centralized JSON modules if running in sandboxed preview.
 */
async function loadCentralizedPortfolioData(): Promise<{
  data: PortfolioBundle;
  sourceMode: 'github-pages-json' | 'bundled-json-layer';
}> {
  const version = CENTRALIZED_JSON_STORE.settings.dataVersion;
  const endpoints = [
    'profile.json',
    'skills.json',
    'experience.json',
    'projects.json',
    'achievements.json',
    'education.json',
    'social-links.json',
    'website-settings.json'
  ];

  try {
    const responses = await Promise.all(
      endpoints.map((file) =>
        fetch(resolveRepositoryAssetPath(`/data/${file}`, version), {
          headers: { Accept: 'application/json' }
        })
      )
    );

    if (responses.every((res) => res.ok && res.headers.get('content-type')?.includes('application/json'))) {
      const [
        profile,
        skillsJson,
        experienceJson,
        projectsJson,
        achievementsJson,
        educationJson,
        socialLinks,
        settings
      ] = await Promise.all(responses.map((r) => r.json()));

      const hydrated: PortfolioBundle = {
        profile,
        skills: Array.isArray(skillsJson) ? skillsJson : skillsJson.items || [],
        experience: Array.isArray(experienceJson) ? experienceJson : experienceJson.items || [],
        projects: Array.isArray(projectsJson) ? projectsJson : projectsJson.items || [],
        achievements: Array.isArray(achievementsJson)
          ? achievementsJson
          : achievementsJson.items || [],
        education: Array.isArray(educationJson) ? educationJson : educationJson.items || [],
        socialLinks,
        settings
      };

      return {
        data: normalizePortfolioData(hydrated),
        sourceMode: 'github-pages-json'
      };
    }
  } catch {
    // Expected in single-file preview environments where /data/*.json isn't served separately
  }

  return {
    data: normalizePortfolioData(CENTRALIZED_JSON_STORE),
    sourceMode: 'bundled-json-layer'
  };
}

// ============================================================================
// 4. PROGRAMMATIC VALID PDF GENERATOR FOR CV DOWNLOAD (public/documents/resume.pdf)
// ============================================================================

/**
 * Checks if a real repository PDF exists at `profile.resume` (e.g. `/documents/resume.pdf`).
 * If found on your local server or GitHub Pages deployment, downloads that exact PDF;
 * otherwise generates an instant valid PDF from your JSON profile so the button never fails.
 */
async function triggerResumePdfDownload(bundle: PortfolioBundle, onStatus?: (msg: string) => void) {
  const { profile, experience, skills, achievements, education, socialLinks, settings } = bundle;
  const filename = profile.resumeFilename || 'resume.pdf';

  if (profile.resume) {
    try {
      const resolvedUrl = resolveRepositoryAssetPath(profile.resume, settings.dataVersion);
      const res = await fetch(resolvedUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = resolvedUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (onStatus) onStatus(`Downloaded ${filename}`);
        return;
      }
    } catch {
      // Fallback to programmatic PDF generation if static PDF file is not yet placed
    }
  }

  const sanitizePdfText = (str: string) =>
    str
      .replace(/[^\x20-\x7E]/g, '-')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const lines: { text: string; size: number; bold?: boolean; gap?: number }[] = [
    { text: profile.name.toUpperCase(), size: 18, bold: true, gap: 22 },
    { text: `${profile.designation} | ${profile.location}`, size: 10.5, bold: true, gap: 15 },
    {
      text: `Email: ${socialLinks.email} | LinkedIn: ${socialLinks.linkedin} | GitHub: ${socialLinks.github}`,
      size: 8.5,
      gap: 20
    },
    { text: 'EXECUTIVE SUMMARY', size: 11, bold: true, gap: 14 },
    { text: profile.introduction, size: 9.5, gap: 13 },
    { text: profile.aboutExtended, size: 9.5, gap: 20 },
    { text: 'CORE RELIABILITY METRICS', size: 11, bold: true, gap: 14 },
    ...profile.metrics.map((m) => ({
      text: `• ${m.label}: ${m.value} (${m.detail})`,
      size: 9.5,
      gap: 13
    })),
    { text: '', size: 8, gap: 10 },
    { text: 'WORK EXPERIENCE', size: 11, bold: true, gap: 14 },
    ...experience.flatMap((exp) => [
      {
        text: `${exp.role} — ${exp.company} (${exp.startDate} to ${exp.endDate})`,
        size: 10,
        bold: true,
        gap: 13
      },
      ...exp.keyContributions.map((c) => ({
        text: `  - ${c}`,
        size: 9,
        gap: 12
      })),
      { text: '', size: 6, gap: 6 }
    ]),
    { text: 'TECHNICAL SKILLS', size: 11, bold: true, gap: 14 },
    {
      text: skills.map((s) => s.name).join(', '),
      size: 9,
      gap: 18
    },
    { text: 'CERTIFICATIONS & ACHIEVEMENTS', size: 11, bold: true, gap: 14 },
    ...achievements.map((a) => ({
      text: `• ${a.title} — ${a.organization} (${a.date})`,
      size: 9,
      gap: 13
    })),
    { text: '', size: 8, gap: 10 },
    { text: 'EDUCATION', size: 11, bold: true, gap: 14 },
    ...education.map((e) => ({
      text: `• ${e.degree}, ${e.institution} (${e.startYear}-${e.graduationYear}) — ${e.grade}`,
      size: 9,
      gap: 13
    }))
  ];

  // Wrap long lines cleanly at ~88 characters
  const wrappedOps: string[] = ['BT'];
  let y = 755;

  for (const item of lines) {
    if (!item.text) {
      y -= item.gap || 10;
      continue;
    }
    const words = item.text.split(' ');
    const chunks: string[] = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > 88) {
        chunks.push(current.trim());
        current = w;
      } else {
        current = `${current} ${w}`.trim();
      }
    }
    if (current) chunks.push(current);

    for (const chunk of chunks) {
      if (y < 52) break;
      const fontRef = item.bold ? '/F2' : '/F1';
      wrappedOps.push(`${fontRef} ${item.size} Tf`);
      wrappedOps.push(`1 0 0 1 46 ${y} Tm`);
      wrappedOps.push(`(${sanitizePdfText(chunk)}) Tj`);
      y -= item.gap || 13;
    }
  }
  wrappedOps.push('ET');

  const contentStream = wrappedOps.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);

  if (onStatus) {
    onStatus(`Downloaded ${filename}`);
  }
}

// ============================================================================
// 5. PERMITTED SOCIAL ICONS COMPONENT (STRICTLY ONLY THREE: EMAIL, LINKEDIN, GITHUB)
// ============================================================================

const PermittedSocialIcons: React.FC<{
  socialLinks: SocialLinksData;
  size?: 'sm' | 'md';
  showLabels?: boolean;
}> = ({ socialLinks, size = 'md', showLabels = false }) => {
  const iconDim = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const btnPadding = showLabels ? 'px-3.5 py-2.5 gap-2.5' : 'p-2.5';

  return (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Contact and social profiles">
      {/* 1. Email Envelope Icon */}
      <a
        href={`mailto:${socialLinks.email}`}
        aria-label={`Send email to ${socialLinks.email}`}
        className={`group inline-flex items-center justify-center rounded-xl border border-[#263247] bg-[#121826]/90 text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#5B8CFF]/60 hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
      >
        <Mail className={`${iconDim} text-[#5B8CFF] transition-transform duration-200 group-hover:scale-110`} />
        {showLabels && <span className="text-xs font-medium text-[#F1F5F9]">Email</span>}
      </a>

      {/* 2. Official LinkedIn Logo */}
      <a
        href={socialLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open LinkedIn profile in new tab"
        className={`group inline-flex items-center justify-center rounded-xl border border-[#263247] bg-[#121826]/90 text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#5B8CFF]/60 hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
      >
        <svg
          className={`${iconDim} fill-current text-[#5B8CFF] transition-transform duration-200 group-hover:scale-110`}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
        {showLabels && <span className="text-xs font-medium text-[#F1F5F9]">LinkedIn</span>}
      </a>

      {/* 3. Official GitHub Logo */}
      <a
        href={socialLinks.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open GitHub profile in new tab"
        className={`group inline-flex items-center justify-center rounded-xl border border-[#263247] bg-[#121826]/90 text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#8B7CFF]/60 hover:bg-[#192235] transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${btnPadding}`}
      >
        <svg
          className={`${iconDim} fill-current text-[#F1F5F9] transition-transform duration-200 group-hover:scale-110`}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
        {showLabels && <span className="text-xs font-medium text-[#F1F5F9]">GitHub</span>}
      </a>
    </div>
  );
};

// ============================================================================
// 6. BESPOKE SVG ARCHITECTURE ILLUSTRATIONS & ASSET PREVIEWS
// ============================================================================

const ProfileArchitectureIllustration: React.FC<{
  name: string;
  profileImage?: string;
  dataVersion?: string;
}> = ({ name, profileImage, dataVersion }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [profileImage]);

  const resolvedPhotoUrl = profileImage
    ? resolveRepositoryAssetPath(profileImage, dataVersion)
    : '';
  const showRealPhoto = Boolean(resolvedPhotoUrl) && !imgFailed;

  return (
    <div className="relative w-full max-w-[380px] mx-auto select-none">
      {/* Ambient Glow */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#5B8CFF]/20 via-[#8B7CFF]/15 to-transparent blur-2xl pointer-events-none" />
      <div className="relative rounded-2xl border border-[#263247] bg-[#121826]/90 backdrop-blur-xl p-5 shadow-2xl overflow-hidden">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#263247]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5B8CFF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B7CFF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#263247]" />
          </div>
          <span className="font-mono text-[11px] text-[#94A3B8] tracking-wider uppercase">
            prod-eks-ap-south-1
          </span>
        </div>

        {showRealPhoto ? (
          <div className="relative rounded-xl bg-[#080B12] border border-[#263247]/80 overflow-hidden aspect-[4/3]">
            <img
              src={resolvedPhotoUrl}
              alt={`${name} — Profile Photograph`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#080B12]/95 via-[#080B12]/60 to-transparent flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#F1F5F9] px-2.5 py-1 rounded-md bg-[#121826]/90 border border-[#263247]">
                {name}
              </span>
              <span className="font-mono text-[10px] text-emerald-400 px-2 py-1 rounded-md bg-[#121826]/90 border border-[#263247]">
                99.99% SLA
              </span>
            </div>
          </div>
        ) : (
          /* Custom Geometric SRE Avatar & Topology SVG Fallback */
          <svg
            viewBox="0 0 340 245"
            className="w-full h-auto rounded-xl bg-[#080B12] border border-[#263247]/80"
            role="img"
            aria-label={`${name} Cloud & SRE Infrastructure Avatar`}
          >
            <defs>
              <linearGradient id="nodeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5B8CFF" />
                <stop offset="100%" stopColor="#8B7CFF" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#5B8CFF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#080B12" stopOpacity="0" />
              </radialGradient>
              <pattern id="microGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#192235" strokeWidth="0.8" />
              </pattern>
            </defs>

            <rect width="340" height="245" fill="url(#microGrid)" />
            <circle cx="170" cy="112" r="95" fill="url(#coreGlow)" />

            {/* Orbital Topology Rings */}
            <circle cx="170" cy="112" r="82" fill="none" stroke="#263247" strokeDasharray="4 4" strokeWidth="1.2" />
            <circle cx="170" cy="112" r="58" fill="none" stroke="#5B8CFF" strokeOpacity="0.35" strokeWidth="1" />

            {/* Connecting Telemetry Lines */}
            <line x1="64" y1="54" x2="132" y2="90" stroke="#5B8CFF" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="276" y1="54" x2="208" y2="90" stroke="#8B7CFF" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="64" y1="172" x2="132" y2="134" stroke="#8B7CFF" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="276" y1="172" x2="208" y2="134" stroke="#5B8CFF" strokeOpacity="0.45" strokeWidth="1.2" />

            {/* Stylized Executive Engineer Silhouette inside Hex/Circle */}
            <circle cx="170" cy="112" r="44" fill="#121826" stroke="url(#nodeGrad)" strokeWidth="2" />
            {/* Head */}
            <circle cx="170" cy="97" r="14" fill="#192235" stroke="#5B8CFF" strokeWidth="1.6" />
            {/* Shoulders */}
            <path
              d="M 143 139 C 145 121, 195 121, 197 139"
              fill="#192235"
              stroke="#8B7CFF"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Satellite Cluster Nodes */}
            <g transform="translate(36, 36)">
              <rect width="56" height="26" rx="6" fill="#121826" stroke="#263247" />
              <circle cx="12" cy="13" r="3.5" fill="#34D399" />
              <text x="21" y="16" fill="#F1F5F9" fontSize="9" fontFamily="monospace">
                EKS-01
              </text>
            </g>

            <g transform="translate(248, 36)">
              <rect width="56" height="26" rx="6" fill="#121826" stroke="#263247" />
              <circle cx="12" cy="13" r="3.5" fill="#5B8CFF" />
              <text x="21" y="16" fill="#F1F5F9" fontSize="9" fontFamily="monospace">
                TF-IaC
              </text>
            </g>

            <g transform="translate(36, 162)">
              <rect width="56" height="26" rx="6" fill="#121826" stroke="#263247" />
              <circle cx="12" cy="13" r="3.5" fill="#8B7CFF" />
              <text x="21" y="16" fill="#F1F5F9" fontSize="9" fontFamily="monospace">
                OTEL
              </text>
            </g>

            <g transform="translate(248, 162)">
              <rect width="56" height="26" rx="6" fill="#121826" stroke="#263247" />
              <circle cx="12" cy="13" r="3.5" fill="#34D399" />
              <text x="21" y="16" fill="#F1F5F9" fontSize="9" fontFamily="monospace">
                99.99%
              </text>
            </g>

            {/* Bottom Telemetry Pulse Bar */}
            <rect x="24" y="208" width="292" height="22" rx="6" fill="#121826" stroke="#263247" />
            <circle cx="38" cy="219" r="3.5" fill="#34D399" />
            <text x="48" y="222" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              SLO STATUS: HEALTHY · 0 ACTIVE P1 INCIDENTS
            </text>
          </svg>
        )}

        {/* Bottom Live Status Strip */}
        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-mono text-[#94A3B8] truncate max-w-[230px]">
            ASSET: {profileImage || '/assets/profile.png'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Verified Build
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectArchitectureThumbnail: React.FC<{ variant: string; title: string }> = ({
  variant,
  title
}) => {
  const palettes: Record<string, { primary: string; secondary: string; badge: string }> = {
    aegis: { primary: '#5B8CFF', secondary: '#8B7CFF', badge: 'SELF-HEALING K8S' },
    terragrid: { primary: '#8B7CFF', secondary: '#5B8CFF', badge: 'MULTI-AZ IAC' },
    pulseslo: { primary: '#5B8CFF', secondary: '#38BDF8', badge: 'BURN-RATE SLO' },
    sentinelpg: { primary: '#8B7CFF', secondary: '#6366F1', badge: 'PATRONI HA RPO=0' },
    gitopscms: { primary: '#5B8CFF', secondary: '#8B7CFF', badge: 'PAGES CMS GITOPS' },
    netprobe: { primary: '#60A5FA', secondary: '#8B7CFF', badge: 'L4/L7 DIAGNOSTICS' }
  };

  const theme = palettes[variant] || palettes.aegis;

  return (
    <div className="relative w-full aspect-[16/9] bg-[#080B12] border-b border-[#263247] overflow-hidden">
      <svg
        viewBox="0 0 400 225"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#192235" strokeWidth="1" />
          </pattern>
          <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.primary} stopOpacity="0.28" />
            <stop offset="100%" stopColor={theme.secondary} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <rect width="400" height="225" fill={`url(#grid-${variant})`} />
        <rect width="400" height="225" fill={`url(#grad-${variant})`} />

        {/* Architecture Node Graph */}
        <g stroke="#263247" strokeWidth="1.5" fill="none">
          <path d="M 85 112 L 165 72 L 245 112 L 320 82" />
          <path d="M 85 112 L 165 152 L 245 112 L 320 144" />
        </g>

        {/* Left Ingress Node */}
        <rect x="35" y="92" width="64" height="40" rx="8" fill="#121826" stroke={theme.primary} strokeWidth="1.5" />
        <text x="67" y="116" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontFamily="monospace">
          INGRESS
        </text>

        {/* Top Control Plane Node */}
        <rect x="135" y="50" width="72" height="40" rx="8" fill="#121826" stroke="#263247" strokeWidth="1.5" />
        <text x="171" y="74" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          CONTROL
        </text>

        {/* Bottom Worker Node */}
        <rect x="135" y="134" width="72" height="40" rx="8" fill="#121826" stroke="#263247" strokeWidth="1.5" />
        <text x="171" y="158" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
          WORKERS
        </text>

        {/* Center Hub Node */}
        <circle cx="245" cy="112" r="24" fill="#192235" stroke={theme.secondary} strokeWidth="2" />
        <circle cx="245" cy="112" r="8" fill={theme.primary} />

        {/* Right Telemetry / Output Nodes */}
        <rect x="304" y="64" width="62" height="32" rx="7" fill="#121826" stroke="#263247" />
        <text x="335" y="84" textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontFamily="monospace">
          METRICS
        </text>

        <rect x="304" y="128" width="62" height="32" rx="7" fill="#121826" stroke="#263247" />
        <text x="335" y="148" textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontFamily="monospace">
          STATE
        </text>

        {/* Top-Left Badge */}
        <rect x="16" y="14" width="136" height="22" rx="6" fill="#121826" stroke="#263247" />
        <text x="84" y="28" textAnchor="middle" fill={theme.primary} fontSize="9.5" fontFamily="monospace" fontWeight="bold">
          {theme.badge}
        </text>
      </svg>
    </div>
  );
};

// ============================================================================
// 7. REPOSITORY & PAGES CMS CONFIGURATION BLUEPRINT MODAL
//    (Exposes real pages.config.yml, deploy.yml & JSON architecture — zero fake auth)
// ============================================================================

const PAGES_CMS_YAML = `# pages.config.yml — GitHub-Backed Pages CMS Configuration
# Connect securely at https://app.pagescms.org using GitHub OAuth
media:
  - name: profile_assets
    label: Profile & Brand Images
    input: public/assets/profile
    output: /assets/profile
  - name: project_assets
    label: Project Thumbnails
    input: public/assets/projects
    output: /assets/projects
  - name: certificate_assets
    label: Certificates & Badges
    input: public/assets/certificates
    output: /assets/certificates
  - name: company_assets
    label: Company Logos
    input: public/assets/companies
    output: /assets/companies
  - name: documents
    label: Resume & PDF Documents
    input: public/documents
    output: /documents

content:
  - name: profile
    label: 1. Profile & Hero Section
    type: file
    path: public/data/profile.json
    fields:
      - { name: name, label: Full Name, type: string, required: true }
      - { name: designation, label: Primary Designation, type: string, required: true }
      - { name: rotatingRoles, label: Rotating Hero Roles, type: string, list: true }
      - { name: introduction, label: Hero Introduction, type: text, required: true }
      - { name: aboutExtended, label: Extended Bio, type: text }
      - { name: availabilityStatus, label: Availability Banner, type: string }
      - { name: location, label: Location, type: string }
      - { name: yearsExperience, label: Years of Experience, type: string }
      - { name: profileImage, label: Profile Image, type: image, options: { media: profile_assets } }
      - { name: resume, label: Latest CV PDF, type: file, options: { media: documents } }
      - { name: resumeFilename, label: Download Filename, type: string }

  - name: skills
    label: 2. Technical Skills
    type: file
    path: public/data/skills.json
    fields:
      - name: items
        label: Skills List
        type: object
        list: true
        fields:
          - { name: id, label: Unique ID, type: string, required: true }
          - { name: name, label: Skill Name, type: string, required: true }
          - name: category
            label: Category
            type: select
            options:
              values:
                - Operating Systems
                - Cloud Platforms
                - DevOps Tools
                - Automation & Scripting
                - Monitoring & Logging
                - Databases
                - Networking
                - Version Control
                - Application Support
          - { name: icon, label: Icon Key, type: string }
          - { name: proficiency, label: Proficiency % (Optional), type: number }
          - { name: yearsOfExperience, label: Years (Optional), type: number }
          - { name: order, label: Display Order, type: number, default: 1 }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: experience
    label: 3. Work Experience
    type: file
    path: public/data/experience.json
    fields:
      - name: items
        label: Experience Entries
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: company, label: Company Name, type: string, required: true }
          - { name: role, label: Job Title, type: string, required: true }
          - { name: employmentType, label: Employment Type, type: string }
          - { name: startDate, label: Start Date (YYYY-MM), type: string }
          - { name: endDate, label: End Date or Present, type: string }
          - { name: location, label: Location, type: string }
          - { name: companyLogo, label: Company Logo, type: image, options: { media: company_assets } }
          - { name: responsibilities, label: Responsibilities, type: text, list: true }
          - { name: keyContributions, label: Key Contributions, type: text, list: true }
          - { name: technologies, label: Technologies, type: string, list: true }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: projects
    label: 4. Projects Showcase
    type: file
    path: public/data/projects.json
    fields:
      - name: items
        label: Projects
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: title, label: Project Title, type: string, required: true }
          - { name: thumbnail, label: Thumbnail Image, type: image, options: { media: project_assets } }
          - { name: shortDescription, label: Short Description, type: text }
          - { name: detailedDescription, label: Detailed Description, type: text }
          - { name: technologies, label: Technologies Used, type: string, list: true }
          - { name: keyFeatures, label: Key Features, type: string, list: true }
          - { name: githubUrl, label: GitHub URL, type: string }
          - { name: liveUrl, label: Live Demo URL, type: string }
          - { name: category, label: Category, type: string }
          - { name: featured, label: Featured Project, type: boolean, default: false }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: achievements
    label: 5. Achievements & Certifications
    type: file
    path: public/data/achievements.json
    fields:
      - name: items
        label: Achievements
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: title, label: Achievement Title, type: string, required: true }
          - { name: organization, label: Issuing Organization, type: string }
          - { name: date, label: Issue Date, type: string }
          - { name: badgeImage, label: Badge Image, type: image, options: { media: certificate_assets } }
          - { name: description, label: Description, type: text }
          - { name: verificationUrl, label: Verification URL, type: string }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: education
    label: 6. Education
    type: file
    path: public/data/education.json
    fields:
      - name: items
        label: Education Entries
        type: object
        list: true
        fields:
          - { name: id, label: ID, type: string, required: true }
          - { name: degree, label: Degree / Qualification, type: string, required: true }
          - { name: institution, label: Institution Name, type: string }
          - { name: university, label: University Name, type: string }
          - { name: startYear, label: Start Year, type: string }
          - { name: graduationYear, label: Graduation Year, type: string }
          - { name: grade, label: CGPA / Percentage, type: string }
          - { name: description, label: Description, type: text }
          - { name: order, label: Order, type: number }
          - { name: visible, label: Visible, type: boolean, default: true }

  - name: social_links
    label: 7. Social & Contact Links (Only 3 Permitted)
    type: file
    path: public/data/social-links.json
    fields:
      - { name: email, label: Email Address, type: string, required: true }
      - { name: linkedin, label: LinkedIn URL, type: string, required: true }
      - { name: github, label: GitHub URL, type: string, required: true }

  - name: website_settings
    label: 8. Website & Footer Settings
    type: file
    path: public/data/website-settings.json
    fields:
      - { name: siteTitle, label: Website Title, type: string }
      - { name: siteDescription, label: SEO Description, type: text }
      - { name: brandLogoText, label: Brand Logo Text, type: string }
      - { name: footerSummary, label: Footer Summary, type: text }
      - { name: copyrightText, label: Footer Copyright, type: string }
      - { name: dataVersion, label: Cache-Bust Asset Version, type: string }`;

const GITHUB_WORKFLOW_YAML = `# .github/workflows/deploy.yml
name: Build & Deploy Portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Validate JSON Data Schemas
        run: node -e "['profile','skills','experience','projects','achievements','education','social-links','website-settings'].forEach(f => JSON.parse(require('fs').readFileSync('public/data/' + f + '.json', 'utf8')))"

      - name: Build Static Bundle
        run: npm run build

      - name: Configure GitHub Pages
        uses: actions/configure-pages@v5

      - name: Upload Static Artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4`;

const CmsArchitectureModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  bundle: PortfolioBundle;
  sourceMode: string;
}> = ({ isOpen, onClose, bundle, sourceMode }) => {
  const [activeTab, setActiveTab] = useState<'workflow' | 'pages-yml' | 'deploy-yml' | 'json'>('workflow');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B12]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-blueprint-title"
    >
      <div className="relative w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-[#263247] bg-[#0D111B] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#263247] bg-[#121826]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#5B8CFF]/15 border border-[#5B8CFF]/30 text-[#5B8CFF]">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h3 id="cms-blueprint-title" className="text-base sm:text-lg font-semibold text-[#F1F5F9]">
                GitHub-Backed Pages CMS & Static Deployment Architecture
              </h3>
              <p className="text-xs text-[#94A3B8]">
                Zero exposed secrets · Atomic Git commits · Automated GitHub Pages CI/CD
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close CMS Blueprint Modal"
            className="p-2 rounded-xl border border-[#263247] text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#192235] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 px-6 py-3 border-b border-[#263247] bg-[#0D111B]">
          {[
            { id: 'workflow', label: '1. GitOps Workflow & Security' },
            { id: 'pages-yml', label: '2. pages.config.yml' },
            { id: 'deploy-yml', label: '3. deploy.yml (Actions)' },
            { id: 'json', label: '4. Live JSON Data Inspector' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-[#5B8CFF] text-[#080B12] font-semibold shadow-sm'
                  : 'bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#263247]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-[#94A3B8]">
          {activeTab === 'workflow' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl border border-[#5B8CFF]/30 bg-[#5B8CFF]/10 text-[#F1F5F9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <Lock className="w-4 h-4 text-[#5B8CFF]" />
                    Real GitHub OAuth Content Management via Pages CMS
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Instead of insecure frontend password prompts or exposed Personal Access Tokens, all content edits authenticate via GitHub OAuth on Pages CMS and commit directly to <code className="text-[#F1F5F9]">public/data/*.json</code>.
                  </p>
                </div>
                <a
                  href={bundle.settings.cmsDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-[#080B12] font-semibold text-xs transition-colors"
                >
                  Open Pages CMS
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    step: 'STEP 01 · AUTHENTICATE',
                    title: 'GitHub Repository OAuth',
                    desc: 'Owner signs in at app.pagescms.org with GitHub. Repository write permissions are enforced natively by GitHub.'
                  },
                  {
                    step: 'STEP 02 · EDIT & UPLOAD',
                    title: 'Visual JSON & Asset Editing',
                    desc: 'Add/edit/reorder skills, projects, experience, certifications, images (/assets/*), and replace /documents/resume.pdf.'
                  },
                  {
                    step: 'STEP 03 · ATOMIC COMMIT',
                    title: 'Direct Commit to main',
                    desc: 'Pages CMS validates fields against pages.config.yml and commits updated JSON or binary assets directly to GitHub.'
                  },
                  {
                    step: 'STEP 04 · STATIC DEPLOY',
                    title: 'GitHub Actions → GitHub Pages',
                    desc: 'Push triggers .github/workflows/deploy.yml, validating all 8 JSON schemas and deploying static assets globally.'
                  }
                ].map((item) => (
                  <div key={item.step} className="p-4 rounded-xl border border-[#263247] bg-[#121826]">
                    <span className="font-mono text-[11px] text-[#5B8CFF]">{item.step}</span>
                    <h4 className="text-[#F1F5F9] font-semibold mt-1">{item.title}</h4>
                    <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-[#263247] bg-[#121826] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>
                  Active Runtime Data Layer:{' '}
                  <strong className="font-mono text-[#F1F5F9]">{sourceMode}</strong>
                </span>
                <span className="font-mono text-[#8B7CFF]">
                  Schema Version: v{bundle.settings.dataVersion}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'pages-yml' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#F1F5F9]">pages.config.yml</span>
                <button
                  onClick={() => copyText('pages', PAGES_CMS_YAML)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#263247] bg-[#121826] text-xs text-[#F1F5F9] hover:border-[#5B8CFF]"
                >
                  {copiedKey === 'pages' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'pages' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-[#263247] bg-[#080B12] font-mono text-xs text-[#F1F5F9] overflow-x-auto leading-relaxed">
                {PAGES_CMS_YAML}
              </pre>
            </div>
          )}

          {activeTab === 'deploy-yml' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#F1F5F9]">.github/workflows/deploy.yml</span>
                <button
                  onClick={() => copyText('deploy', GITHUB_WORKFLOW_YAML)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#263247] bg-[#121826] text-xs text-[#F1F5F9] hover:border-[#5B8CFF]"
                >
                  {copiedKey === 'deploy' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'deploy' ? 'Copied' : 'Copy Workflow'}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-[#263247] bg-[#080B12] font-mono text-xs text-[#F1F5F9] overflow-x-auto leading-relaxed">
                {GITHUB_WORKFLOW_YAML}
              </pre>
            </div>
          )}

          {activeTab === 'json' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#F1F5F9]">
                  Centralized JSON State (8 Collections · {bundle.skills.length} Skills · {bundle.projects.length} Projects)
                </span>
                <button
                  onClick={() => copyText('json', JSON.stringify(bundle, null, 2))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#263247] bg-[#121826] text-xs text-[#F1F5F9] hover:border-[#5B8CFF]"
                >
                  {copiedKey === 'json' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'json' ? 'Copied' : 'Copy JSON'}
                </button>
              </div>
              <pre className="p-4 rounded-xl border border-[#263247] bg-[#080B12] font-mono text-xs text-[#F1F5F9] overflow-x-auto max-h-96 leading-relaxed">
                {JSON.stringify(bundle, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. PROJECT DETAILS MODAL
// ============================================================================

const ProjectDetailsModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B12]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-[#263247] bg-[#0D111B] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ProjectArchitectureThumbnail variant={project.thumbnail} title={project.title} />
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 p-2 rounded-xl border border-[#263247] bg-[#080B12]/90 text-[#F1F5F9] hover:bg-[#192235] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#5B8CFF]/15 text-[#5B8CFF] border border-[#5B8CFF]/30">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono bg-[#8B7CFF]/15 text-[#8B7CFF] border border-[#8B7CFF]/30">
                <Sparkles className="w-3 h-3" />
                Featured Architecture
              </span>
            )}
          </div>

          <div>
            <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-[#F1F5F9]">
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              {project.detailedDescription}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-3">
              Key Engineering Capabilities
            </h4>
            <ul className="space-y-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9] mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#121826] text-[#F1F5F9] border border-[#263247]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#263247] flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#192235] hover:bg-[#232F47] text-[#F1F5F9] border border-[#263247] text-sm font-medium transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              Source Repository
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-[#080B12] text-sm font-semibold transition-colors"
              >
                Live Architecture Docs
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. ICON HELPER FOR SKILL CATEGORIES
// ============================================================================

const renderSkillIcon = (iconKey: string) => {
  const props = { className: 'w-4 h-4 text-[#5B8CFF]' };
  switch (iconKey) {
    case 'cloud':
      return <Cloud {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'file-code':
      return <FileCode2 {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    default:
      return <Terminal {...props} />;
  }
};

// ============================================================================
// 10. MAIN APPLICATION COMPONENT (All 8 Public Sections Driven by JSON)
// ============================================================================

export function App() {
  const [bundle, setBundle] = useState<PortfolioBundle>(() =>
    normalizePortfolioData(CENTRALIZED_JSON_STORE)
  );
  const [sourceMode, setSourceMode] = useState<'github-pages-json' | 'bundled-json-layer'>(
    'bundled-json-layer'
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Typing role animation state
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [typedText, setTypedText] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Skills filter state
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('All');
  const [skillSearch, setSkillSearch] = useState<string>('');

  // Projects filter & modal state
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  // CMS Blueprint modal & toast state
  const [cmsModalOpen, setCmsModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const observerRef = useRef<IntersectionObserver | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  // Load centralized JSON data on mount
  useEffect(() => {
    let mounted = true;
    loadCentralizedPortfolioData().then(({ data, sourceMode: mode }) => {
      if (!mounted) return;
      setBundle(data);
      setSourceMode(mode);
      document.title = data.settings.siteTitle;
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Scroll listener for sticky frosted glass header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section IntersectionObserver
  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'achievements',
      'education',
      'contact'
    ];
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [bundle]);

  // Smooth animated typing effect for multiple professional roles
  useEffect(() => {
    const roles = bundle.profile.rotatingRoles;
    if (!roles || roles.length === 0) return;

    const currentFullRole = roles[roleIndex % roles.length];
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedText(currentFullRole);
      return;
    }

    const speed = isDeleting ? 34 : 62;
    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentFullRole) {
        setTimeout(() => setIsDeleting(true), 1700);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          isDeleting
            ? currentFullRole.substring(0, typedText.length - 1)
            : currentFullRole.substring(0, typedText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, bundle.profile.rotatingRoles]);

  // Derived skill categories & filtered list
  const skillCategories = useMemo(() => {
    const orderedCategories: SkillCategory[] = [
      'Operating Systems',
      'Cloud Platforms',
      'DevOps Tools',
      'Automation & Scripting',
      'Monitoring & Logging',
      'Databases',
      'Networking',
      'Version Control',
      'Application Support'
    ];
    const present = new Set(bundle.skills.map((s) => s.category));
    return ['All', ...orderedCategories.filter((c) => present.has(c))];
  }, [bundle.skills]);

  const filteredSkills = useMemo(() => {
    return bundle.skills.filter((skill) => {
      const matchesCat =
        selectedSkillCategory === 'All' || skill.category === selectedSkillCategory;
      const matchesSearch =
        !skillSearch.trim() ||
        skill.name.toLowerCase().includes(skillSearch.toLowerCase()) ||
        skill.category.toLowerCase().includes(skillSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [bundle.skills, selectedSkillCategory, skillSearch]);

  // Derived project filters & filtered list
  const projectFilters = useMemo(() => {
    const cats = Array.from(new Set(bundle.projects.map((p) => p.category)));
    return ['All', 'Featured', ...cats];
  }, [bundle.projects]);

  const filteredProjects = useMemo(() => {
    return bundle.projects.filter((proj) => {
      if (selectedProjectFilter === 'All') return true;
      if (selectedProjectFilter === 'Featured') return proj.featured;
      return proj.category === selectedProjectFilter;
    });
  }, [bundle.projects, selectedProjectFilter]);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadCv = () => {
    void triggerResumePdfDownload(bundle, triggerToast);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(bundle.socialLinks.email);
    setCopiedEmail(true);
    triggerToast(`Copied ${bundle.socialLinks.email}`);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const { profile, settings, socialLinks } = bundle;

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F1F5F9] antialiased selection:bg-[#5B8CFF]/30 selection:text-[#F1F5F9] overflow-x-hidden">
      {/* Subtle Ambient Background Lighting & Engineering Grid */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #263247 1px, transparent 1px), linear-gradient(to bottom, #263247 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }}
        />
        <div className="absolute -top-40 left-1/4 w-[540px] h-[540px] rounded-full bg-[#5B8CFF]/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-[#8B7CFF]/10 blur-[140px]" />
      </div>

      {/* ====================================================================
          SECTION 1: STICKY NAVIGATION / TASK BAR
         ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080B12]/85 backdrop-blur-xl border-b border-[#263247] shadow-lg shadow-black/30'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5B8CFF] to-[#8B7CFF] p-[1px] shadow-md shadow-[#5B8CFF]/20">
                <div className="w-full h-full rounded-[11px] bg-[#080B12] flex items-center justify-center font-mono font-bold text-sm text-[#F1F5F9] group-hover:bg-[#121826] transition-colors">
                  {profile.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              </div>
              <span className="font-mono font-semibold text-sm sm:text-base tracking-tight text-[#F1F5F9]">
                {settings.brandLogoText}
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
              {settings.navigation.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-[#F1F5F9] bg-[#192235] border border-[#263247] shadow-sm'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#121826]/70 border border-transparent'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions: Download CV + Mobile Hamburger */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={handleDownloadCv}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-[#080B12] font-semibold text-xs sm:text-sm transition-all duration-200 shadow-md shadow-[#5B8CFF]/20 hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2.5 rounded-xl border border-[#263247] bg-[#121826] text-[#F1F5F9] hover:bg-[#192235] transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#263247] bg-[#0D111B]/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-2xl">
            {settings.navigation.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#192235] text-[#F1F5F9] border border-[#263247]'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#121826]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-[#263247] flex items-center justify-between px-2">
              <PermittedSocialIcons socialLinks={socialLinks} size="sm" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCmsModalOpen(true);
                }}
                className="text-xs font-mono text-[#5B8CFF] hover:underline"
              >
                Pages CMS Docs
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ====================================================================
            SECTION 2: HERO BANNER & ABOUT OVERVIEW
           ==================================================================== */}
        <section id="home" className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Identity, Typing Role, CTAs & Social Icons */}
              <div className="lg:col-span-7 space-y-6">
                {/* Availability Pill */}
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#263247] bg-[#121826]/90 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                  </span>
                  <span className="text-xs font-medium text-[#F1F5F9]">
                    {profile.availabilityStatus}
                  </span>
                </div>

                {/* Name & Primary Designation */}
                <div className="space-y-2.5">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F5F9] leading-[1.1]">
                    {profile.name}
                  </h1>
                  <p className="text-lg sm:text-xl font-medium text-[#94A3B8]">
                    {profile.designation}
                  </p>
                </div>

                {/* Animated Typing Role Bar */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#263247] bg-[#0D111B] font-mono text-xs sm:text-sm">
                  <span className="text-[#5B8CFF]">$ role --active</span>
                  <span className="text-[#F1F5F9] font-semibold">
                    {typedText}
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-[#8B7CFF] animate-pulse" />
                  </span>
                </div>

                {/* Short Impactful Introduction */}
                <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
                  {profile.introduction}
                </p>

                {/* Primary Hero CTAs: View My Work, Download CV, Contact Me */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    onClick={() => scrollToSection('#projects')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#5B8CFF] to-[#747FFF] hover:opacity-95 text-[#080B12] font-semibold text-sm transition-all duration-200 shadow-lg shadow-[#5B8CFF]/20 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>View My Work</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleDownloadCv}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#263247] bg-[#121826] hover:bg-[#192235] hover:border-[#5B8CFF]/50 text-[#F1F5F9] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#5B8CFF]" />
                    <span>Download CV</span>
                  </button>

                  <button
                    onClick={() => scrollToSection('#contact')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#263247] bg-[#0D111B] hover:bg-[#192235] text-[#F1F5F9] font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#8B7CFF]" />
                    <span>Contact Me</span>
                  </button>
                </div>

                {/* Location + ONLY 3 Permitted Social Icons */}
                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#263247]/80 max-w-2xl">
                  <div className="flex items-center gap-4 text-xs text-[#94A3B8] font-mono">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#5B8CFF]" />
                      {profile.location}
                    </span>
                    <span>·</span>
                    <span>{profile.yearsExperience}</span>
                  </div>

                  <PermittedSocialIcons socialLinks={socialLinks} />
                </div>
              </div>

              {/* Right Column: Profile Visual & System Telemetry Card */}
              <div className="lg:col-span-5">
                <ProfileArchitectureIllustration
                  name={profile.name}
                  profileImage={profile.profileImage}
                  dataVersion={settings.dataVersion}
                />
              </div>
            </div>

            {/* Integrated About & Production Telemetry Strip */}
            <div
              id="about"
              className="mt-16 sm:mt-20 rounded-2xl border border-[#263247] bg-[#0D111B]/90 backdrop-blur-xl p-6 sm:p-8 shadow-xl scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#5B8CFF] uppercase tracking-wider">
                    <Terminal className="w-4 h-4" />
                    <span>Engineering Philosophy & Operational Focus</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F1F5F9]">
                    Resilience by Design, Automation by Default
                  </h2>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {profile.aboutExtended}
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {profile.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-[#263247] bg-[#121826] hover:border-[#5B8CFF]/40 transition-colors"
                    >
                      <div className="font-mono text-2xl sm:text-3xl font-bold bg-gradient-to-r from-[#5B8CFF] to-[#8B7CFF] bg-clip-text text-transparent">
                        {metric.value}
                      </div>
                      <div className="text-xs font-semibold text-[#F1F5F9] mt-1">
                        {metric.label}
                      </div>
                      <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                        {metric.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 3: TECHNICAL SKILLS (All 9 Categories + Honest Proficiency)
           ==================================================================== */}
        {settings.sectionVisibility.skills && (
          <section
            id="skills"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#263247]/70 bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5B8CFF]">
                    01 // Technical Stack & Infrastructure Capabilities
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                    Skills & Operational Domains
                  </h2>
                  <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl">
                    Categorized across 9 core cloud, Linux systems, DevOps, and production reliability disciplines. Managed dynamically via <code className="text-xs font-mono text-[#F1F5F9]">skills.json</code>.
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={skillSearch}
                    onChange={(e) => setSkillSearch(e.target.value)}
                    placeholder="Filter tools or platforms..."
                    aria-label="Filter skills"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#263247] bg-[#121826] text-sm text-[#F1F5F9] placeholder-[#94A3B8] focus:outline-none focus:border-[#5B8CFF]"
                  />
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {skillCategories.map((cat) => {
                  const active = selectedSkillCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSkillCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#5B8CFF] text-[#080B12] font-semibold shadow-md shadow-[#5B8CFF]/20'
                          : 'bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#263247] hover:border-[#5B8CFF]/40'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Skill Cards Grid */}
              {filteredSkills.length === 0 ? (
                <div className="p-10 rounded-2xl border border-[#263247] bg-[#121826] text-center text-sm text-[#94A3B8]">
                  No skills match your current filter. Try resetting the category or search term.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="group p-5 rounded-2xl border border-[#263247] bg-[#121826] hover:bg-[#192235]/80 hover:border-[#5B8CFF]/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="p-2.5 rounded-xl bg-[#080B12] border border-[#263247] group-hover:border-[#5B8CFF]/40 transition-colors">
                            {renderSkillIcon(skill.icon)}
                          </div>
                          {typeof skill.yearsOfExperience === 'number' && (
                            <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#080B12] text-[#94A3B8] border border-[#263247]">
                              {skill.yearsOfExperience}y exp
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-[#F1F5F9] leading-snug">
                            {skill.name}
                          </h3>
                          <p className="text-[11px] font-mono text-[#94A3B8] mt-1">
                            {skill.category}
                          </p>
                        </div>
                      </div>

                      {/* Render proficiency progress bar ONLY when proficiency is explicitly configured in JSON */}
                      {typeof skill.proficiency === 'number' && (
                        <div className="space-y-1.5 pt-1">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-[#94A3B8]">Proficiency</span>
                            <span className="text-[#5B8CFF] font-semibold">{skill.proficiency}%</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#080B12] overflow-hidden border border-[#263247]/60">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#5B8CFF] to-[#8B7CFF] transition-all duration-700"
                              style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ====================================================================
            SECTION 4: WORK EXPERIENCE TIMELINE
           ==================================================================== */}
        {settings.sectionVisibility.experience && (
          <section
            id="experience"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#263247]/70 scroll-mt-20"
          >
            <div className="max-w-5xl mx-auto space-y-12">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#8B7CFF]">
                  02 // Career & Production Track Record
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                  Work Experience
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8]">
                  Reverse-chronological leadership across cloud architecture, SRE, and mission-critical application support.
                </p>
              </div>

              <div className="relative space-y-8 before:absolute before:inset-y-2 before:left-4 sm:before:left-6 before:w-px before:bg-gradient-to-b before:from-[#5B8CFF] before:via-[#8B7CFF] before:to-[#263247]">
                {bundle.experience.map((exp, index) => (
                  <article
                    key={exp.id}
                    className="relative pl-12 sm:pl-16"
                  >
                    {/* Glowing Timeline Node */}
                    <div
                      className={`absolute left-2 sm:left-4 top-6 w-4 h-4 rounded-full border-2 border-[#080B12] ${
                        index === 0
                          ? 'bg-[#5B8CFF] ring-4 ring-[#5B8CFF]/20'
                          : 'bg-[#8B7CFF] ring-4 ring-[#8B7CFF]/15'
                      }`}
                    />

                    <div className="p-6 sm:p-8 rounded-2xl border border-[#263247] bg-[#121826] hover:border-[#5B8CFF]/40 transition-all shadow-lg space-y-5">
                      {/* Header Row */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-xl border border-[#263247] bg-[#080B12] flex items-center justify-center shrink-0 font-mono font-bold text-sm text-[#5B8CFF]">
                            {exp.company.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold text-[#F1F5F9]">
                              {exp.role}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-[#94A3B8]">
                              <span className="font-semibold text-[#F1F5F9]">{exp.company}</span>
                              <span>·</span>
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-[#192235] text-[#5B8CFF] border border-[#263247]">
                                {exp.employmentType}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-[#94A3B8]">
                          <span className="inline-flex items-center gap-1.5 text-[#F1F5F9]">
                            <Calendar className="w-3.5 h-3.5 text-[#5B8CFF]" />
                            {exp.startDate} — {exp.endDate}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#8B7CFF]" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-[#94A3B8] leading-relaxed">{exp.summary}</p>

                      {/* Responsibilities */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9]">
                          Core Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#5B8CFF] mt-2 shrink-0" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Highlighted Measurable Key Contributions */}
                      <div className="p-4 rounded-xl border border-[#5B8CFF]/25 bg-[#080B12]/80 space-y-2.5">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-[#5B8CFF] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Measurable Impact & Key Contributions
                        </h4>
                        <ul className="space-y-2">
                          {exp.keyContributions.map((contrib, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F1F5F9]">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{contrib}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies Used */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0D111B] text-[#94A3B8] border border-[#263247]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ====================================================================
            SECTION 5: PROJECTS SHOWCASE (Category Filters + Details Modal)
           ==================================================================== */}
        {settings.sectionVisibility.projects && (
          <section
            id="projects"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#263247]/70 bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#5B8CFF]">
                    03 // Production Engineering & Open-Source Systems
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                    Featured & Technical Projects
                  </h2>
                  <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl">
                    Infrastructure blueprints, autonomous remediation engines, and SRE diagnostic tooling managed via <code className="text-xs font-mono text-[#F1F5F9]">projects.json</code>.
                  </p>
                </div>

                {/* Project Category Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {projectFilters.map((filter) => {
                    const active = selectedProjectFilter === filter;
                    return (
                      <button
                        key={filter}
                        onClick={() => setSelectedProjectFilter(filter)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#5B8CFF] text-[#080B12] font-semibold shadow-md shadow-[#5B8CFF]/20'
                            : 'bg-[#121826] text-[#94A3B8] hover:text-[#F1F5F9] border border-[#263247]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Responsive Project Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-2xl border border-[#263247] bg-[#121826] hover:border-[#5B8CFF]/60 transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden shadow-lg"
                  >
                    <div
                      onClick={() => setActiveProjectModal(project)}
                      className="cursor-pointer"
                    >
                      <ProjectArchitectureThumbnail
                        variant={project.thumbnail}
                        title={project.title}
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#5B8CFF]">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#8B7CFF]/15 text-[#8B7CFF] border border-[#8B7CFF]/30">
                              <Sparkles className="w-3 h-3" />
                              Featured
                            </span>
                          )}
                        </div>

                        <h3
                          onClick={() => setActiveProjectModal(project)}
                          className="text-lg font-bold text-[#F1F5F9] group-hover:text-[#5B8CFF] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#080B12] text-[#94A3B8] border border-[#263247]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="px-2 py-1 rounded-lg text-[11px] font-mono text-[#94A3B8]">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#263247] flex items-center justify-between gap-2">
                          <button
                            onClick={() => setActiveProjectModal(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B8CFF] hover:text-[#8B7CFF] transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Project Details</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="p-2 rounded-lg border border-[#263247] bg-[#080B12] text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#5B8CFF]/50 transition-colors"
                            >
                              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                />
                              </svg>
                            </a>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} live site`}
                                className="p-2 rounded-lg border border-[#263247] bg-[#080B12] text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#5B8CFF]/50 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ====================================================================
            SECTION 6: ACHIEVEMENTS & CERTIFICATIONS
           ==================================================================== */}
        {settings.sectionVisibility.achievements && (
          <section
            id="achievements"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#263247]/70 scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto space-y-10">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#8B7CFF]">
                  04 // Industry Credentials & Recognition
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                  Achievements & Certifications
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl">
                  Verified cloud architecture, Kubernetes administration, and production engineering awards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bundle.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="group p-6 rounded-2xl border border-[#263247] bg-[#121826] hover:border-[#8B7CFF]/50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-5 shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      {/* Custom Certification Badge Emblem */}
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5B8CFF]/20 to-[#8B7CFF]/20 border border-[#5B8CFF]/40 flex items-center justify-center shrink-0">
                        <Award className="w-7 h-7 text-[#5B8CFF]" />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-[#8B7CFF] font-medium">
                            {ach.organization}
                          </span>
                          <span className="text-[#263247]">•</span>
                          <span className="font-mono text-xs text-[#94A3B8]">{ach.date}</span>
                        </div>

                        <h3 className="text-lg font-bold text-[#F1F5F9] leading-snug">
                          {ach.title}
                        </h3>

                        <p className="text-sm text-[#94A3B8] leading-relaxed">
                          {ach.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#263247] flex flex-wrap items-center justify-between gap-2 text-xs">
                      {ach.credentialId ? (
                        <span className="font-mono text-[#94A3B8]">
                          ID: <span className="text-[#F1F5F9]">{ach.credentialId}</span>
                        </span>
                      ) : (
                        <span className="font-mono text-[#94A3B8]">Verified Credential</span>
                      )}

                      {ach.verificationUrl && (
                        <a
                          href={ach.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#5B8CFF] hover:text-[#8B7CFF] transition-colors"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ====================================================================
            SECTION 7: EDUCATION SECTION
           ==================================================================== */}
        {settings.sectionVisibility.education && (
          <section
            id="education"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#263247]/70 bg-[#0D111B]/50 scroll-mt-20"
          >
            <div className="max-w-5xl mx-auto space-y-10">
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5B8CFF]">
                  05 // Academic Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                  Education
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {bundle.education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-6 sm:p-7 rounded-2xl border border-[#263247] bg-[#121826] hover:border-[#5B8CFF]/40 transition-all space-y-4 shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-xl bg-[#080B12] border border-[#263247] text-[#5B8CFF]">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#192235] text-[#F1F5F9] border border-[#263247]">
                        {edu.startYear} — {edu.graduationYear}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#F1F5F9] leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-[#5B8CFF]">{edu.institution}</p>
                      <p className="text-xs text-[#94A3B8]">{edu.university}</p>
                    </div>

                    <div className="inline-block px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono text-xs">
                      {edu.grade}
                    </div>

                    {edu.description && (
                      <p className="text-sm text-[#94A3B8] leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          SECTION 8: FOOTER & CONTACT CTA (Strictly Only 3 Permitted Social Icons)
         ==================================================================== */}
      <footer
        id="contact"
        className="relative z-10 border-t border-[#263247] bg-[#080B12] pt-16 sm:pt-20 pb-12 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto space-y-14">
          {/* High-Impact Contact CTA Banner */}
          <div className="relative rounded-3xl border border-[#263247] bg-gradient-to-br from-[#121826] via-[#0D111B] to-[#192235] p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#5B8CFF]/15 blur-3xl pointer-events-none" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5B8CFF]">
                  06 // Direct Engineering Contact
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                  {settings.footerCtaTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                  {settings.footerCtaSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#5B8CFF] hover:bg-[#4A7DF2] text-[#080B12] font-semibold text-sm transition-all shadow-lg shadow-[#5B8CFF]/20"
                >
                  <Mail className="w-4 h-4" />
                  <span>{socialLinks.email}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#263247] bg-[#121826] hover:bg-[#192235] text-xs font-mono text-[#94A3B8] hover:text-[#F1F5F9] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Email Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Footer Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#263247]">
            {/* Brand & Summary */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5B8CFF] to-[#8B7CFF] p-[1px]">
                  <div className="w-full h-full rounded-[7px] bg-[#080B12] flex items-center justify-center font-mono font-bold text-xs text-[#F1F5F9]">
                    {profile.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                </div>
                <span className="font-mono font-semibold text-base text-[#F1F5F9]">
                  {settings.brandLogoText}
                </span>
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed max-w-md">
                {settings.footerSummary}
              </p>
              {/* Strictly ONLY the 3 Permitted Social Icons */}
              <PermittedSocialIcons socialLinks={socialLinks} showLabels />
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9]">
                Quick Navigation
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {settings.navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="text-[#94A3B8] hover:text-[#5B8CFF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* GitHub-Backed Pages CMS Management Links */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F9]">
                Content Management
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                All portfolio JSON data, images, and PDF resumes are version-controlled in GitHub and edited securely via Pages CMS.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={settings.cmsDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#263247] bg-[#121826] hover:border-[#5B8CFF]/60 text-xs font-medium text-[#F1F5F9] transition-colors"
                >
                  <span>Manage via Pages CMS</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#5B8CFF]" />
                </a>
                <button
                  onClick={() => setCmsModalOpen(true)}
                  className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-[#263247] bg-[#0D111B] hover:border-[#8B7CFF]/60 text-xs font-mono text-[#94A3B8] hover:text-[#F1F5F9] transition-colors cursor-pointer"
                >
                  <span>CMS & GitHub Docs</span>
                  <FileCode2 className="w-3.5 h-3.5 text-[#8B7CFF]" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Back-to-Top */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>{settings.copyrightText}</p>
            <button
              onClick={() => scrollToSection('#home')}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#263247] bg-[#121826] hover:bg-[#192235] text-[#F1F5F9] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-4 h-4 text-[#5B8CFF]" />
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Non-Intrusive Toast Notification */}
      <ProjectDetailsModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />

      <CmsArchitectureModal
        isOpen={cmsModalOpen}
        onClose={() => setCmsModalOpen(false)}
        bundle={bundle}
        sourceMode={sourceMode}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#5B8CFF]/40 bg-[#121826]/95 backdrop-blur-md text-xs font-medium text-[#F1F5F9] shadow-2xl"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
