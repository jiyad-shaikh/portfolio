import { Mail, Github, Linkedin } from 'lucide-react';

// PLACEHOLDERS: fill in `value` and the real link appears everywhere (contact section + footer).
//  - email    -> just the address, e.g. 'name@domain.com'
//  - github / linkedin -> the full profile URL
export const contactLinks = [
  { id: 'email', label: 'Email', icon: Mail, value: '', placeholder: 'jiyads919@gmail.com' },
  { id: 'github', label: 'GitHub', icon: Github, value: '', placeholder: 'https://github.com/jiyad-shaikh/' },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, value: '', placeholder: 'https://www.linkedin.com/in/mohammed-jiyad-shaikh/' },
];

export const hrefFor = ({ id, value }) => {
  if (!value) return '';
  return id === 'email' ? `mailto:${value}` : value;
};

export const displayValue = ({ value, placeholder }) => (value ? value.replace(/^https?:\/\//, '') : placeholder);
