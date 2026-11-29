/**
 * Astralena AI wordmark: a four-point star beside the name.
 * `bot` appends "BOT" on screens wide enough to fit it.
 */
export default function Brand({ bot = false, className = "" }) {
  return (
    <span className={`brand inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="brand-star h-[1.05em] w-[1.05em] flex-none"
      >
        <path
          d="M12 1.5c.7 5.4 2.6 8.4 5.6 9.6 1.9.8 3.6 1 5 .9-1.4.1-3.1.3-5 .9-3 1.2-4.9 4.2-5.6 9.6-.7-5.4-2.6-8.4-5.6-9.6-1.9-.6-3.6-.8-5-.9 1.4-.1 3.1-.1 5-.9 3-1.2 4.9-4.2 5.6-9.6Z"
          fill="currentColor"
        />
      </svg>
      <span className="whitespace-nowrap">
        ASTRALENA <span className="brand-ai">AI</span>
        {bot ? <span className="brand-bot hidden sm:inline"> BOT</span> : null}
      </span>
    </span>
  );
}
