import { ExternalLink, Github } from 'lucide-react';
import Button from '../ui/Button.jsx';

const kinds = {
  live: { label: 'Live project', pending: 'Live link coming soon', icon: ExternalLink, variant: 'primary' },
  github: { label: 'GitHub repository', pending: 'Repository coming soon', icon: Github, variant: 'ghost' },
};

/** Renders a real external link, or a tasteful disabled state when the URL is empty. */
export default function ProjectLink({ kind, url }) {
  const { label, pending, icon, variant } = kinds[kind];
  if (!url) {
    return (
      <Button variant="ghost" icon={icon} disabled>
        {pending}
      </Button>
    );
  }
  return (
    <Button variant={variant} icon={icon} href={url} target="_blank" rel="noopener noreferrer">
      {label}
    </Button>
  );
}
