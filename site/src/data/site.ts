export const profile = {
  name: '刘晓东',
  nameEn: 'Liu Xiaodong',
  role: 'Cloud Infrastructure Engineer · 云基础设施工程师',
  email: '1105185454@qq.com',
  platform: 'https://ops.liuxd.dev',
  resumePdf: '/resume/liuxiaodong-resume.pdf',
  resumeEn: '/resume/resume-cloud-en.html',
  location: 'Remote / UTC+8',
  cities: ['Global Remote', 'Web3 Infra', 'Cloud Infra'],
};

export const stats = [
  { n: 11, unit: 'yrs', label: 'Enterprise Networking & Linux' },
  { n: 16, unit: '+', label: 'Infra Automation & IaC Labs' },
  { n: 20, unit: '+', label: 'Live Web3 RPC & AI Probes' },
  { n: 21, unit: 'cases', label: 'AIOps Fault-Injection Evals' },
];

/** level: 熟悉 = 长期在用；掌握 = 实验中完整做过并能讲清原理；实践 = 搭建并跑通过 */
export const skills: { area: string; items: string; level: '熟悉' | '掌握' | '实践' }[] = [
  { area: '网络与安全', items: 'TCP/IP · DNS · TLS · VLAN/VPN · 交换机/路由器/防火墙 · SSH Tunnel · fail2ban', level: '熟悉' },
  { area: 'Linux 系统', items: 'Ubuntu/Debian 安全加固 · systemd · UFW/iptables · 磁盘/内存/IO 排障', level: '熟悉' },
  { area: '公有云与 IaC', items: 'AWS (VPC · IAM · EC2 · ALB · S3 · RDS) · Terraform (Modules · Remote State) · Ansible', level: '掌握' },
  { area: '容器与 K8s', items: 'Docker 多阶段构建 · Kubernetes (k3s / kubeadm / EKS) · Helm · RBAC · Ingress', level: '掌握' },
  { area: 'GitOps 与 CI/CD', items: 'GitHub Actions · Argo CD 声明式交付 · git revert 秒级回滚 · Jenkins', level: '掌握' },
  { area: '可观测性与灾备', items: 'Prometheus · PromQL · Grafana · Alertmanager 依赖抑制 · Blackbox · restic R2 加密备份', level: '掌握' },
  { area: '自动化脚本', items: 'Python (FastAPI · httpx · pytest) · Bash · 轻量 AIOps 告警根因分析与审批自愈', level: '熟悉' },
  { area: '企业 IT 底座', items: 'VMware 虚拟化 · Nginx 负载均衡 · MySQL 主从与 PITR · Redis · 数据分析', level: '熟悉' },
];

export const journey = [
  {
    time: '2013 – 2024',
    title: 'Enterprise IT & Network Infrastructure · 11 年制造业信息部',
    text: '独立负责约 500 人制造企业的网络架构（交换机、路由器、防火墙、VLAN/VPN）、3 台物理机 VMware 虚拟化平台与 ERP/服务器运维，并用 Python 实现批量业务自动化。',
  },
  {
    time: '2024 – 2026',
    title: 'Data & Engineering Upskilling',
    text: '系统进阶 Python 自动化开发与数据分析，取得 IBM Data Analyst 专业证书。',
  },
  {
    time: '2026.09 – 10',
    title: 'Infrastructure Automation · 16 个底层与容器实战项目',
    text: '在自建集群上从 Linux 安全加固、Ansible、Docker、Prometheus 一路打通到 Kubernetes GitOps 零停机发布与回滚。',
  },
  {
    time: '2026.10 – 至今',
    title: 'Live Cloud & Web3 Infra Platform · ops.liuxd.dev',
    text: '在公网云服务器上用 K3s + Argo CD 长期运行真实生产平台：上线 Web3 Public RPC & AI API 实时观测站、AWS VPC Terraform 生成器、零公网暴露控制面加固、异地加密备份与带人工审批护栏的 AIOps 运维值班系统。',
  },
  {
    time: 'NOW',
    title: 'Seeking Cloud Infrastructure / DevOps / Web3 Infra Roles',
    text: '专注 AWS + Terraform + Kubernetes + 网络排障，面向海外远程、外企云底座与 Web3 基础设施团队，可随时到岗。',
    now: true,
  },
];
