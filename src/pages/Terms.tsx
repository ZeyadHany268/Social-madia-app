export default function Terms() {
  return (
    <div className="reading space-y-4 py-10">
      <h1 className="font-display text-2xl text-ink">Terms of use</h1>
      <p className="text-sm leading-6 text-muted">
        Connect is a student project built for practice. Accounts, posts, comments and images you add are stored on
        the Route Academy training API and can be seen by anyone using the same demo service.
      </p>
      <section className="space-y-2">
        <h2 className="font-display text-lg text-ink">Please don't</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-ink-2">
          <li>post anyone else's private information;</li>
          <li>upload content you don't have the right to share;</li>
          <li>use the demo to send spam or impersonate someone.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="font-display text-lg text-ink">No warranty</h2>
        <p className="text-sm leading-6 text-muted">
          This is a demonstration app. Posts, accounts and settings can be reset or removed at any time without
          notice, and nothing here is a promise of storage or uptime.
        </p>
      </section>
    </div>
  );
}
