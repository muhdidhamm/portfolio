import { CloudCog, Code2, Database, Gauge, LockKeyhole, ServerCog } from 'lucide-react';
import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Infrastructure',
    icon: ServerCog,
    skills: ['Linux', 'AIX', 'Windows Server', 'VMware', 'Proxmox', 'Hyper-V'],
  },
  {
    title: 'Cloud & DevOps',
    icon: CloudCog,
    skills: ['AWS', 'Vercel', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
  },
  {
    title: 'Monitoring',
    icon: Gauge,
    skills: ['Grafana', 'Zabbix', 'OpenObserve', 'Wazuh'],
  },
  {
    title: 'Backend',
    icon: Code2,
    skills: ['Node.js', 'Python', 'REST APIs'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['PostgreSQL', 'MariaDB', 'SQL Server'],
  },
  {
    title: 'Security',
    icon: LockKeyhole,
    skills: ['SIEM', 'Vulnerability Scanning', 'Hardening', 'Log Analysis'],
  },
];
