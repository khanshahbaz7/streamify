import { Link } from "react-router";

const highlights = [
  {
    title: "Practice with real people",
    body: "Match with learners who speak the language you're studying.",
  },
  {
    title: "Talk, don't study",
    body: "Real conversations and video calls beat flashcards every time.",
  },
  {
    title: "One calm place",
    body: "Friends, messages and calls without the noise of social media.",
  },
];

const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="grid min-h-dvh bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-sm">
        <Link
          to="/"
          className="mb-10 inline-flex items-center"
          aria-label="Streamify home"
        >
          <span className="text-h3 font-extrabold tracking-tight text-content">
            Streamify
          </span>
        </Link>

        <h1 className="text-h1">{title}</h1>
        <p className="mt-2 text-body text-content-secondary">{subtitle}</p>

        <div className="mt-8">{children}</div>

        {footer && (
          <p className="mt-6 text-body text-content-secondary">{footer}</p>
        )}
      </div>
    </div>

    <aside className="relative hidden border-l border-border bg-surface lg:flex lg:flex-col lg:justify-center lg:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse at 30% 20%, black, transparent 70%)",
        }}
      />
      <div className="relative max-w-sm">
        <p className="text-micro font-medium uppercase tracking-[0.14em] text-content-secondary">
          Language exchange
        </p>
        <h2 className="mt-3 text-display font-bold tracking-tight text-content">
          Less interface.
          <br />
          More conversation.
        </h2>
        <ul className="mt-8 space-y-5">
          {highlights.map((item) => (
            <li key={item.title} className="border-l-2 border-accent/40 pl-3.5">
              <p className="text-body font-medium text-content">{item.title}</p>
              <p className="mt-0.5 text-body text-content-secondary">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  </div>
);

export default AuthShell;
