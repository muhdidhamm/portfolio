import { Github, Linkedin, Mail } from 'lucide-react';
import type { ContactLink } from '../types/portfolio';

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    href: 'mailto:idham@example.com',
    value: 'idham@example.com',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/your-linkedin',
    value: 'linkedin.com/in/your-linkedin',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/your-username',
    value: 'github.com/your-username',
    icon: Github,
  },
];
