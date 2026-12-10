export default function Privacy() {
  return (
    <div className="reading space-y-4 py-10">
      <h1 className="font-display text-2xl text-ink">Privacy</h1>
      <p className="text-sm leading-6 text-muted">
        Connect is a student project, not a commercial service. This page explains what the app itself does with
        your data.
      </p>
      <section className="space-y-2">
        <h2 className="font-display text-lg text-ink">What is stored</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-ink-2">
          <li>the name, email, date of birth and gender you give when you sign up;</li>
          <li>your posts, comments, likes, bookmarks and follows;</li>
          <li>a login token in your browser's local storage, cleared when you log out.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg text-ink">Where it goes</h2>
        <p className="text-sm leading-6 text-muted">
          Everything you create is sent to the Route Academy training API, which this demo uses as its backend.
          The app sends nothing else anywhere and sets no analytics or advertising cookies.
        </p>
      </section>
    </div>
  );
}
