import Hero from '../components/sections/Hero.jsx';
import Stats from '../components/sections/Stats.jsx';
import About from '../components/sections/About.jsx';
import FeaturedProjects from '../components/sections/FeaturedProjects.jsx';
import Skills from '../components/sections/Skills.jsx';
import Process from '../components/sections/Process.jsx';
import Contact from '../components/sections/Contact.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

export default function Home() {
  usePageMeta(
    'Jiyad Shaikh | MERN Developer & Web Designer',
    'Jiyad Shaikh is a full-stack MERN developer, web designer and AI application developer building complete web applications and visually engaging digital experiences.'
  );
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProjects />
      <About />
      <Skills />
      <Process />
      <Contact />
    </>
  );
}
