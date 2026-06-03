import type { ExperienceItem } from '../types/portfolio';

export const experienceItems: ExperienceItem[] = [
  {
    role: 'System Engineer',
    company: 'Enterprise Infrastructure Team',
    period: '2024 - Present',
    summary:
      'Supports resilient server platforms, monitoring systems, automation workflows, and security-aligned operations.',
    highlights: [
      'Maintained Linux, UNIX, Windows Server, and virtualization environments.',
      'Improved operational visibility through dashboards, alert routing, and log analysis.',
      'Built scripts and runbooks that reduced repetitive administration work.',
    ],
  },
  {
    role: 'Infrastructure & Monitoring Specialist',
    company: 'Hybrid Operations Environment',
    period: '2022 - 2024',
    summary:
      'Focused on observability, incident response readiness, backup reliability, and secure platform configuration.',
    highlights: [
      'Delivered monitoring coverage for servers, databases, applications, and network-adjacent services.',
      'Supported hardening, vulnerability review, and audit-driven remediation workflows.',
      'Documented disaster recovery procedures and restore validation steps.',
    ],
  },
  {
    role: 'Full Stack IT Engineer',
    company: 'Automation and Internal Tools',
    period: '2020 - 2022',
    summary:
      'Created internal utilities and integration patterns that connected infrastructure operations with web-based tools.',
    highlights: [
      'Built REST API integrations and administrative interfaces for operational workflows.',
      'Used Python, Node.js, and SQL to automate reporting, checks, and data handling.',
      'Collaborated across support, engineering, and security stakeholders.',
    ],
  },
];
