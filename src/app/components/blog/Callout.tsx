import type { ReactNode } from "react";

const TYPES = ["tip", "note", "warning"] as const;

type CalloutType = (typeof TYPES)[number];

const LABELS: Record<CalloutType, string> = {
  tip: "Tip",
  note: "Note",
  warning: "Warning",
};

function CalloutIcon({ type }: { type: CalloutType }) {
  if (type === "tip") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="blog-callout-icon">
        <path
          d="M10 2.5a5.25 5.25 0 0 0-2.7 9.76c.4.24.7.7.7 1.2V14h4v-.54c0-.5.3-.96.7-1.2A5.25 5.25 0 0 0 10 2.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M8.2 15.4h3.6M8.6 17h2.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "warning") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true" className="blog-callout-icon">
        <path
          d="M10 3.2 17.2 16H2.8L10 3.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M10 8v3.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="10" cy="13.6" r="0.7" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="blog-callout-icon">
      <circle cx="10" cy="10" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 9.1v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="10" cy="6.7" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: string;
  title?: string;
  children?: ReactNode;
}) {
  const kind: CalloutType = TYPES.includes(type as CalloutType)
    ? (type as CalloutType)
    : "note";

  return (
    <aside className={`blog-callout blog-callout-${kind}`} role="note">
      <div className="blog-callout-head">
        <CalloutIcon type={kind} />
        {title ? <p className="blog-callout-title">{title}</p> : <span className="sr-only">{LABELS[kind]}</span>}
      </div>
      <div className="blog-callout-body">{children}</div>
    </aside>
  );
}
