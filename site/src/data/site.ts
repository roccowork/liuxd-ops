export const profile = {
  name: 'Liu Xiaodong',
  nameEn: 'Liu Xiaodong',
  role: 'Cloud Infrastructure Engineer',
  email: '1105185454@qq.com',
  platform: 'https://ops.liuxd.dev',
  resumePdf: '/resume/liuxiaodong-resume.pdf',
  resumeEn: '/resume/resume-cloud-en.html',
  location: 'Remote / UTC+8',
  cities: ['Global Remote', 'Cloud Infra', 'Web3 Infra'],
};

export const stats = [
  { n: 11, unit: 'yrs', label: 'Enterprise Networking & Linux' },
  { n: 16, unit: '+', label: 'Infra Automation & IaC Labs' },
  { n: 20, unit: '+', label: 'Live Web3 RPC & AI Probes' },
  { n: 21, unit: 'cases', label: 'AIOps Fault-Injection Evals' },
];

export const skills: { area: string; items: string; level: 'Core' | 'Proficient' | 'Hands-on' }[] = [
  { area: 'Networking & Security', items: 'TCP/IP · DNS · TLS · VLAN/VPN · Switches/Routers/Firewalls · SSH Tunneling · fail2ban', level: 'Core' },
  { area: 'Linux Systems', items: 'Ubuntu/Debian Hardening · systemd · UFW/iptables · Disk/Memory/IO Troubleshooting', level: 'Core' },
  { area: 'Cloud & IaC', items: 'AWS (VPC · IAM · EC2 · ALB · S3 · RDS) · Terraform (Modules · Remote State) · Ansible', level: 'Proficient' },
  { area: 'Containers & K8s', items: 'Docker Multi-Stage Builds · Kubernetes (k3s / kubeadm / EKS) · Helm · RBAC · Ingress', level: 'Proficient' },
  { area: 'GitOps & CI/CD', items: 'GitHub Actions · Argo CD Declarative Sync · Git Revert Rollbacks · Jenkins', level: 'Proficient' },
  { area: 'Observability & DR', items: 'Prometheus · PromQL · Grafana · Alertmanager Inhibition · Blackbox · restic R2 Backups', level: 'Proficient' },
  { area: 'Automation & AIOps', items: 'Python (FastAPI · httpx · pytest) · Bash · Guardrailed Incident Triage & HITL Remediation', level: 'Core' },
  { area: 'Enterprise Infra', items: 'VMware Virtualization · Nginx Load Balancing · MySQL Replication & PITR · Redis', level: 'Core' },
];

export const journey = [
  {
    time: '2013 – 2024',
    title: 'IT & Network Infrastructure Engineer · Manufacturing Enterprise',
    text: 'Solely managed enterprise networking (switches, routers, firewalls, VLANs, VPNs), a 3-host VMware virtualization cluster, ~100 endpoints, and ERP systems for a 500-person factory; automated ERP and billing workflows with Python.',
  },
  {
    time: '2024 – 2026',
    title: 'Engineering & Data Automation Upskilling',
    text: 'Expanded systematically into Python engineering and data analytics; earned the IBM Data Analyst Professional Certificate.',
  },
  {
    time: '2026.09 – 10',
    title: 'Infrastructure Automation · 16 Verified Production-Style Labs',
    text: 'Built end-to-end cluster labs from Linux hardening, Ansible, Docker, and Prometheus through kubeadm Kubernetes clusters and GitOps zero-downtime delivery.',
  },
  {
    time: '2026.10 – Present',
    title: 'Live Cloud & Web3 Infra Platform · ops.liuxd.dev',
    text: 'Operate a 24/7 K3s + Argo CD production cluster hosting real public tools (Web3 RPC & AI API Observatory, AWS VPC Terraform Planner), zero-exposure control-plane hardening, encrypted off-site backups, and guardrailed AIOps triage.',
  },
  {
    time: 'NOW',
    title: 'Open to Cloud Infrastructure / DevOps / Web3 Infra Roles',
    text: 'Focused on AWS, Terraform, Kubernetes, and deep network troubleshooting for global remote engineering teams.',
    now: true,
  },
];
