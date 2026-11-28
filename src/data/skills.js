import { Layout, Server, Wand2, Bot } from 'lucide-react';

// `span` is the desktop column span (out of 12) for the bento layout.
export const skillGroups = [
  {
    title: 'Frontend',
    icon: Layout,
    text: 'Interfaces that are fast, accessible and pleasant to use.',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    span: 'lg:col-span-7',
  },
  {
    title: 'Backend',
    icon: Server,
    text: 'APIs and data models behind the screen, versioned with Git.',
    items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git and GitHub'],
    span: 'lg:col-span-5',
  },
  {
    title: 'Creative development',
    icon: Wand2,
    text: 'Motion that guides attention instead of competing for it.',
    items: ['GSAP', 'ScrollTrigger', 'Interactive animations'],
    span: 'lg:col-span-5',
  },
  {
    title: 'AI integration',
    icon: Bot,
    text: 'Connecting AI APIs to real features people can use.',
    items: ['AI APIs', 'API integration', 'AI-powered application development'],
    span: 'lg:col-span-7',
  },
];
