import { useEffect } from "react";
import { Link } from "react-router-dom";
import AuroraScene from "../Conpunant/AuroraScene";
import "./contact.css";

const REPO = "https://github.com/ZeyadHany268/Social-madia-app";
const ISSUES = `${REPO}/issues/new`;

export default function Contact() {
  // The page is always dark; without this the root background shows in the
  // scrollbar gutter as a light strip.
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.backgroundColor;
    const prevBody = body.style.backgroundColor;
    html.style.backgroundColor = "#0a0709";
    body.style.backgroundColor = "#0a0709";
    return () => {
      html.style.backgroundColor = prevHtml;
      body.style.backgroundColor = prevBody;
    };
  }, []);

  return (
    <div className="contact-page">
      <AuroraScene />

      <div className="contact-inner">
        <header className="contact-head">
          <p className="contact-kicker">Connect</p>
          <h1 className="contact-title">Contact</h1>
          <p className="contact-lead">
            Connect is a student project, not a product with a support desk. Here is who to write to, and what
            happens after you do.
          </p>
        </header>

        <div className="contact-card">
          <section className="contact-row">
            <h2>Something broke</h2>
            <p>
              A page that will not load, a button that does nothing, a photo that will not upload. Open an issue on
              the repository and say which page you were on and what you expected to happen.
            </p>
            <a className="contact-link" href={ISSUES} target="_blank" rel="noreferrer">
              Open an issue
            </a>
          </section>

          <section className="contact-row">
            <h2>A post or an account breaks the rules</h2>
            <p>
              Abuse, someone&rsquo;s private information, spam. Send the link to the post in the same place. Posts
              live on the Route Academy training API that Connect is built on, and that API is shared with every
              other student using it, so the post may also need removing there.
            </p>
            <a className="contact-link" href={ISSUES} target="_blank" rel="noreferrer">
              Report it
            </a>
          </section>

          <section className="contact-row">
            <h2>You want the code</h2>
            <p>
              The repository is public. Fork it, read it, or take the pieces you want. If you find something worth
              fixing, a pull request is welcome.
            </p>
            <a className="contact-link" href={REPO} target="_blank" rel="noreferrer">
              github.com/ZeyadHany268/Social-madia-app
            </a>
          </section>

          <p className="contact-note">
            No form on this page on purpose. A form on a demo with no backend collects messages nobody reads, and
            the two links above go somewhere that does.
          </p>
        </div>

        <footer className="contact-foot">
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/">Back to Connect</Link>
        </footer>
      </div>
    </div>
  );
}
