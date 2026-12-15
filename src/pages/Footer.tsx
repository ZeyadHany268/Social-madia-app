import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="hidden border-t border-line md:block">
      <div className="shell flex items-center justify-between gap-4 py-6 text-sm text-muted">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-display text-ink">
            Connect
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms" className="transition-colors hover:text-ink">
            Terms
          </Link>
          <Link to="/privacy" className="transition-colors hover:text-ink">
            Privacy
          </Link>
          <Link to="/contact" className="transition-colors hover:text-ink">
            Contact
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Connect</p>
      </div>
    </footer>
  );
}
