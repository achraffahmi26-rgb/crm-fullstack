import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-crm-surface px-4">
      <section className="w-full max-w-lg rounded-lg border border-crm-line bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-orange-50 text-crm-orange">
          <Compass size={28} />
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-crm-orange">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-crm-ink">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-crm-muted">
          The page you are looking for does not exist or may have moved.
          Check the address, or head back to the home page.
        </p>
        <Link
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-crm-orange px-4 text-sm font-semibold text-white hover:bg-crm-orangeDark focus:outline-none focus-visible:ring-2 focus-visible:ring-crm-orange focus-visible:ring-offset-2"
          to="/"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}

export default NotFound;
