import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    title: 'Cybersecurity MCP Tools',
    description:
      'Tooling concept for security workflows, threat-context lookups, log enrichment, and repeatable investigation support.',
    stack: ['TypeScript', 'Node.js', 'Security Automation', 'APIs'],
    repositoryUrl: 'https://github.com/your-username/cybersecurity-mcp-tools',
  },
  {
    title: 'Centralized PDF Generation Server',
    description:
      'Static-friendly service architecture for generating consistent documents from templates, queues, and reusable rendering logic.',
    stack: ['Node.js', 'React', 'PDF', 'Vercel'],
    demoUrl: '#contact',
  },
  {
    title: 'Enterprise Monitoring Stack',
    description:
      'Observability stack design for metrics, logs, alerting, dashboards, and security telemetry across hybrid systems.',
    stack: ['Grafana', 'Zabbix', 'OpenObserve', 'Wazuh'],
  },
  {
    title: 'SQL Server DR and Backup Design',
    description:
      'Disaster recovery plan covering backup strategy, restore validation, retention, RPO/RTO targets, and operational runbooks.',
    stack: ['SQL Server', 'PowerShell', 'DR', 'Backups'],
  },
  {
    title: 'Kubernetes Home Lab',
    description:
      'Hands-on infrastructure lab for container orchestration, ingress, storage, observability, and deployment automation.',
    stack: ['Kubernetes', 'Docker', 'Terraform', 'Linux'],
    repositoryUrl: 'https://github.com/your-username/kubernetes-home-lab',
  },
];
