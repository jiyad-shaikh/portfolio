import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Background from './Background.jsx';
import Navbar from '../navigation/Navbar.jsx';
import Footer from './Footer.jsx';

// Handles "/#about"-style links, including arriving from another route.
function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export default function Layout() {
  useScrollToHash();
  return (
    <>
      <Background />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:text-midnight"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
