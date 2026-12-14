export interface Lane {
  label: string;
  nodes: { name: string; sub?: string; accent?: boolean }[];
}

export interface Case {
  slug: string;
  no: string;
  tag: string;
  title: string;
  summary: string;
  chips: string[];
  stack: string[];
  env: string;
  background: string[];
  lanes: Lane[];
  steps: { title: string; text: string }[];
  issues: { symptom: string; cause: string; fix: string }[];
  results: string[];
  links?: { label: string; href: string }[];
}

const ENV = 'Local VirtualBox + Vagrant cluster (3–4 Ubuntu 22.04 VMs)';

export const cases: Case[] = [
  {
    slug: 'gitops-pipeline',
    no: '01',
    tag: 'CI/CD · GitOps',
    title: 'GitOps Continuous Delivery Pipeline',
    summary:
      'Automated test, container build, and declarative Kubernetes rollout on merge. Faulty releases are blocked by readiness probes with zero downtime, and rollbacks are a single git revert.',
    chips: ['GitHub Actions', 'Jenkins', 'Registry', 'Argo CD', 'Kubernetes'],
    stack: ['GitHub Actions', 'Jenkins Pipeline', 'Docker', 'Private Registry', 'Argo CD', 'Kubernetes', 'Go'],
    env: ENV,
    background: [
      'A Go web application previously relied on manual docker build and kubectl apply steps—error-prone and difficult to audit which commit was live in production.',
      'Goal: make every release traceable to a Git commit, prevent bad builds from affecting users, and turn rollbacks into an auditable Git operation.',
    ],
    lanes: [
      { label: 'CI Checks', nodes: [{ name: 'Open PR' }, { name: 'GitHub Actions', sub: 'go vet · go test' }, { name: 'Merge main', sub: 'Branch Protection' }] },
      { label: 'Build', nodes: [{ name: 'Jenkins Pipeline', sub: 'Poll repo' }, { name: 'docker build', sub: 'In-build tests' }, { name: 'Private Registry', sub: 'tag: build-sha', accent: true }] },
      { label: 'Deploy', nodes: [{ name: 'Update GitOps Repo', sub: 'Bump image tag' }, { name: 'Argo CD', sub: 'auto-sync · selfHeal' }, { name: 'Kubernetes', sub: 'Rolling update', accent: true }] },
    ],
    steps: [
      { title: 'Separate App and GitOps Repos', text: 'Kept application source in labapp and desired cluster state in labapp-gitops so deployment history equals Git history.' },
      { title: 'Automated PR Gates', text: 'Configured GitHub Actions to run go vet and unit tests on every PR with branch protection blocking merges on failure.' },
      { title: 'Immutable Image Tagging', text: 'Built a custom Jenkins image with Docker CLI and tagged images as buildNumber-shortSHA so every running pod maps cleanly to a commit.' },
      { title: 'Least-Privilege Tag Updates', text: 'Scoped Jenkins to a fine-grained token with write access only to labapp-gitops—CI never holds Kubernetes cluster credentials.' },
      { title: 'Declarative Argo CD Sync', text: 'Enabled auto-sync, prune, and selfHeal so manual cluster drift is automatically reconciled back to Git.' },
      { title: 'Faulty Release & Rollback Drill', text: 'Intentionally shipped a misconfigured listening port; readiness probes blocked traffic while maxUnavailable: 0 kept old pods serving. Reverted via git revert with zero downtime.' },
    ],
    issues: [
      { symptom: 'Argo CD Redis pod failed to pull image', cause: 'Default Helm chart image pointed to ECR Public which timed out on local network', fix: 'Overrode values to docker.io mirror and pinned the chart version' },
      { symptom: 'Failing PR could still be merged', cause: 'Required status check had not executed yet when branch protection was created and admins could bypass', fix: 'Added required check explicitly and enabled Enforce for administrators' },
      { symptom: 'Private registry pull failed with HTTP/HTTPS mismatch', cause: 'Extra skip_verify in containerd hosts.toml forced TLS negotiation against an HTTP registry', fix: 'Removed TLS directive and verified HTTP pull in containerd logs' },
      { symptom: 'Pods stayed Running after two nodes powered off', cause: '2 of 3 nodes down triggered Kubernetes mass-failure eviction throttling', fix: 'Cordoned failed nodes and force-deleted stuck pods for immediate rescheduling' },
    ],
    results: [
      'Zero-touch delivery from PR merge to Kubernetes rollout with no SSH access required',
      '100% traceability from running container image tag back to exact Git commit',
      'Bad builds blocked automatically by readiness probes with zero user-facing downtime',
      'Auditable rollbacks completed in minutes via a single git revert',
    ],
    links: [
      { label: 'App Source & Jenkinsfile', href: 'https://github.com/roccowork/labapp' },
      { label: 'GitOps Manifests Repo', href: 'https://github.com/roccowork/labapp-gitops' },
    ],
  },
  {
    slug: 'k8s-observability',
    no: '02',
    tag: 'Kubernetes · Observability',
    title: 'Kubernetes Cluster Bootstrap & Observability Stack',
    summary:
      'Bootstrapped a 3-node Kubernetes v1.34 cluster from scratch with kubeadm, deployed Prometheus + Loki via Helm, and unified metrics, logs, and alerts in Grafana.',
    chips: ['kubeadm', 'containerd', 'Ingress', 'Helm', 'Prometheus', 'Loki'],
    stack: ['kubeadm v1.34', 'containerd', 'Flannel', 'Ingress-nginx', 'Helm', 'kube-prometheus-stack', 'Loki', 'Alloy', 'Grafana'],
    env: ENV,
    background: [
      'Managed cloud Kubernetes hides control-plane bootstrap details, yet production troubleshooting inevitably touches certificates, container runtimes, and CNI networking.',
      'Goal: bootstrap a multi-node cluster manually with kubeadm, deploy workloads, and layer on production-grade metrics and centralized logging.',
    ],
    lanes: [
      { label: 'Cluster', nodes: [{ name: 'Control Plane', sub: 'apiserver · etcd · scheduler' }, { name: 'Workers ×2', sub: 'kubelet · containerd' }, { name: 'Flannel CNI', sub: 'Pinned private NIC' }] },
      { label: 'Traffic', nodes: [{ name: 'Client' }, { name: 'Ingress-nginx', sub: 'NodePort 30080' }, { name: 'Service' }, { name: 'Deployment ×3', accent: true }] },
      { label: 'Telemetry', nodes: [{ name: 'Prometheus', sub: 'ServiceMonitor · Rules' }, { name: 'Loki', sub: 'Alloy log shipper' }, { name: 'Grafana', sub: 'Unified dashboards', accent: true }, { name: 'Alertmanager' }] },
    ],
    steps: [
      { title: 'Bootstrap 1 Control Plane + 2 Workers', text: 'Configured containerd with registry mirrors via hosts.toml while preserving upstream kubeadm image paths.' },
      { title: 'Resolve Dual-NIC IP Selection', text: 'Pinned kubelet node-ip, apiserver advertise-address, and Flannel iface to the host-only private NIC so pods routed cleanly across nodes.' },
      { title: 'Validate Core Workload Lifecycles', text: 'Verified self-healing, scaling, rolling updates, rollbacks, and local PV/PVC persistence across Deployments, Services, and Ingress.' },
      { title: 'Versioned Helm Monitoring Stack', text: 'Installed kube-prometheus-stack with pinned chart versions and Git-tracked values for repeatable helm upgrade/rollback.' },
      { title: 'Centralized Pod Logging', text: 'Deployed Loki + Grafana Alloy (replacing deprecated Promtail) to aggregate pod logs searchable by namespace.' },
      { title: 'Custom Alerts & Ingress Metrics', text: 'Wrote PrometheusRules for replica degradation and exposed ingress-nginx metrics via dedicated Service and ServiceMonitor.' },
    ],
    issues: [
      { symptom: 'Grafana returned HTTP 503 intermittently', cause: '384Mi memory limit caused OOMKilled restart loops', fix: 'Raised resources to requests 256Mi / limits 640Mi' },
      { symptom: 'Chart node-exporter failed to bind port', cause: 'Host-level node-exporter already occupied TCP 9100', fix: 'Reconfigured chart values to listen on 9101' },
      { symptom: 'Ingress request metrics missing in Grafana', cause: 'ingress-nginx v1.14 disables metrics endpoint by default', fix: 'Enabled --enable-metrics and attached ServiceMonitor' },
      { symptom: 'etcd and scheduler scrape targets stayed Down', cause: 'kubeadm binds control-plane metrics to 127.0.0.1 by default', fix: 'Disabled unreachable targets to eliminate chronic false alerts' },
    ],
    results: [
      'Bootstrapped a functional 3-node cluster from bare VMs with full understanding of control-plane components',
      'Verified domain routing, self-healing, horizontal scaling, and zero-downtime rollouts',
      'Unified metrics, pod logs, and alerting dashboards inside Grafana',
      'Version-controlled all Helm configurations for reproducible upgrades and rollbacks',
    ],
  },
  {
    slug: 'automation-toolkit',
    no: '03',
    tag: 'Automation · Containers',
    title: 'Infrastructure Automation & Containerization',
    summary:
      'Codified server provisioning, daily health inspections, container hardening, and drift checks using Shell, Ansible, Python, Docker, and Terraform.',
    chips: ['Shell', 'Ansible', 'Python', 'Docker', 'Terraform'],
    stack: ['Shell', 'cron', 'Ansible', 'Jinja2', 'Ansible Vault', 'Python', 'paramiko', 'Docker', 'Docker Compose', 'Terraform'],
    env: ENV,
    background: [
      'Manual SSH configuration across servers is slow and inevitably leads to configuration drift discovered only during an outage.',
      'Goal: turn recurring operational tasks into idempotent code that produces identical results whether run once or ten times.',
    ],
    lanes: [
      { label: 'Provision', nodes: [{ name: 'Ansible Roles', sub: 'baseline · web · redis' }, { name: 'Target Host', sub: 'SSH · UFW · Nginx · Redis' }, { name: 'Idempotency', sub: 'changed=0', accent: true }] },
      { label: 'Audit', nodes: [{ name: 'cron', sub: 'Daily 09:00' }, { name: 'Python Inspector', sub: 'Prometheus API' }, { name: 'Alertmanager', sub: 'Push alerts', accent: true }] },
      { label: 'Containers', nodes: [{ name: 'Multi-Stage Build', sub: '300MB → 15MB' }, { name: 'Compose', sub: 'Nginx · Go · MySQL · Redis' }, { name: 'Terraform', sub: 'Docker provider', accent: true }] },
    ],
    steps: [
      { title: 'Shell Inspection & Verified Backups', text: 'Built SSH fleet inspection scripts checking disk, memory, load, services, and MySQL replication with strict pipefail backup verification.' },
      { title: 'Idempotent Ansible Roles', text: 'Structured baseline hardening, Nginx, and Redis into reusable roles with Jinja2 templates, Vault-encrypted secrets, and --check --diff dry runs.' },
      { title: 'Concurrent Python Ops CLI', text: 'Queried Prometheus HTTP API for fleet reports and used paramiko thread pools for parallel host execution with isolated failure handling.' },
      { title: 'Hardened Multi-Stage Containers', text: 'Shrank Go runtime images from ~300MB to 15MB running as non-root, segmented frontend/backend Compose networks, and tuned MySQL for 1GB hosts.' },
      { title: 'Terraform Lifecycle & Drift Practice', text: 'Managed remote Docker workloads via Terraform plan/apply/destroy workflows and practiced reconciling external drift.' },
    ],
    issues: [
      { symptom: 'Terraform plan reported drift on every run', cause: 'Docker daemon.json defaults for memory_swap and log_opts were omitted in HCL', fix: 'Declared explicit attributes in HCL to achieve clean zero-diff plans' },
      { symptom: 'Scaled Compose replicas received zero traffic', cause: 'Nginx resolved upstream container DNS only once at startup', fix: 'Reloaded Nginx to pick up new IPs; noted dynamic resolver pattern for production' },
      { symptom: 'Published Docker ports bypassed UFW rules', cause: 'Docker injects iptables NAT rules ahead of UFW host filters', fix: 'Bound published ports strictly to 127.0.0.1 or private interface IPs' },
      { symptom: 'nslookup returned NXDOMAIN while app connected fine', cause: 'BusyBox nslookup appended host search domains unexpectedly', fix: 'Switched to getent hosts to match glibc/app resolution behavior' },
    ],
    results: [
      'Single-command host provisioning with verified idempotency (changed=0 on re-run)',
      'Automated daily fleet health summaries routed directly to Alertmanager',
      'Reduced container image footprint from ~300MB to 15MB with non-root execution',
      'Established plan-before-apply IaC habits and drift detection',
    ],
  },
  {
    slug: 'ha-and-dr',
    no: '04',
    tag: 'High Availability · DR',
    title: 'Web High Availability & Database Disaster Recovery',
    summary:
      'Second-level VIP failover with Keepalived, MySQL GTID replication with Point-in-Time Recovery (PITR) from accidental DROP DATABASE, and sub-minute service alerting.',
    chips: ['Nginx', 'Keepalived', 'MySQL Replication', 'binlog', 'Prometheus'],
    stack: ['Nginx', 'Keepalived', 'MySQL 8.0', 'Redis', 'Prometheus', 'Alertmanager', 'Grafana', 'node_exporter'],
    env: ENV,
    background: [
      'A single load balancer or standalone database creates an immediate single point of failure, and nightly backups alone still lose an entire day of writes after accidental deletion.',
      'Goal: eliminate ingress single points of failure, prove Point-in-Time Recovery, and ensure alerts fire within one minute of failure.',
    ],
    lanes: [
      { label: 'Ingress', nodes: [{ name: 'Client' }, { name: 'VIP', sub: 'VRRP unicast' }, { name: 'Nginx Active/Standby', sub: 'Health script', accent: true }, { name: 'Backends ×2' }] },
      { label: 'Data', nodes: [{ name: 'MySQL Primary', sub: 'GTID · binlog' }, { name: 'Replica', sub: 'super_read_only' }, { name: 'Daily Backup', sub: 'Verified · Off-site', accent: true }] },
      { label: 'Alerting', nodes: [{ name: 'node_exporter' }, { name: 'Prometheus', sub: 'Alert rules' }, { name: 'Alertmanager', sub: 'Group · Inhibit · Silence', accent: true }] },
    ],
    steps: [
      { title: 'Nginx Reverse Proxy & Triage', text: 'Configured upstream load balancing with automatic failover and practiced diagnosing 502, Access denied, and NOAUTH errors.' },
      { title: 'Keepalived Active/Standby VIP', text: 'Shared a virtual IP over unicast VRRP with Nginx health checks achieving sub-second failover on process or host outage.' },
      { title: 'Split-Brain Simulation', text: 'Blocked VRRP heartbeats to intentionally trigger dual-VIP split-brain and inspected ARP tables to observe gratuitous ARP preemption.' },
      { title: 'MySQL GTID Replication', text: 'Built GTID primary-replica replication with super_read_only on replicas and practiced diagnosing IO/SQL thread stops.' },
      { title: 'Point-in-Time Recovery Drill', text: 'Simulated DROP DATABASE and recovered zero-loss state up to the exact pre-drop transaction using full backup + binlog replay.' },
      { title: 'Fleet Alerting & Recovery Notices', text: 'Deployed node_exporter via Ansible, configured Prometheus grouping/inhibition/silences, and verified <1m outage and recovery alerts.' },
    ],
    issues: [
      { symptom: 'VIP returned Connection refused via curl while browser worked', cause: '.100 collided with VirtualBox built-in DHCP server IP', fix: 'Moved VIP to unused .50 and verified MAC ownership via ip neigh' },
      { symptom: 'Removing UFW allow rule did not trigger split-brain', cause: 'Existing VRRP flow remained ESTABLISHED in conntrack ahead of user rules', fix: 'Inserted an explicit iptables DROP rule at the top of the chain to sever heartbeats' },
      { symptom: 'Backup script missed replication coordinates', cause: 'Ubuntu 22.04 mysqldump emitted legacy CHANGE MASTER TO syntax', fix: 'Updated parser to match both legacy and modern CHANGE REPLICATION SOURCE syntax' },
      { symptom: 'Alertmanager container stuck in restart loop', cause: 'Missing config file caused immediate startup exit', fix: 'Added config mount and standardized checking container exit code before logs' },
    ],
    results: [
      'Eliminated ingress single point of failure with automatic VIP failover',
      'Proven zero-data-loss Point-in-Time Recovery from simulated DROP DATABASE',
      'Sub-minute outage detection with automated recovery notifications',
      'Every HA, backup, and alerting path validated via live failure drills',
    ],
  },
];
