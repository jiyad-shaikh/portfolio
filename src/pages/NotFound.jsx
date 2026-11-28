import usePageMeta from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  usePageMeta('Page not found | Jiyad Shaikh', 'This page could not be found.');
  return (
    <section className="page-container flex min-h-screen flex-col items-start justify-center">
      <p className="label-mono">Error 404</p>
      <h1 className="mt-3 text-6xl sm:text-8xl">Page not found</h1>
      <p className="mt-4 max-w-md">That address doesn't lead anywhere. Head back home and try again.</p>
      <Button to="/" className="mt-8">Back to home</Button>
    </section>
  );
}
