export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-6 text-center sm:py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3z" />
              <path d="M20 14v3" />
              <path d="M14 20h3" />
              <path d="M20 20h.01" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">QR Code Generator</h1>
        </div>
        <p className="max-w-xl text-sm text-slate-500 sm:text-base">
          Create custom QR codes for URLs, text, email, phone numbers and WiFi networks &mdash;
          with logos, colors and AI-powered content safety checks.
        </p>
      </div>
    </header>
  );
}
