import { Link } from "react-router-dom";
import { SearchX, ArrowLeft, House } from "lucide-react";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
        <SearchX className="h-7 w-7" strokeWidth={1.7} />
      </div>

      <p className="font-display text-6xl text-ink sm:text-7xl">404</p>

      <h1 className="mt-4 font-display text-xl text-ink">This page doesn't exist</h1>

      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
        The link may be broken, or the page may have been moved somewhere else.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <House className="h-4 w-4" />
          Go home
        </Link>

        <button type="button" onClick={() => window.history.back()} className="btn-ghost">
          <ArrowLeft className="h-4 w-4" />
          Go back
        </button>
      </div>
    </div>
  );
}
