'use client';
import { useEffect, useState } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <header className="sticky top-0 z-40 border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 border-gray-200 dark:border-gray-800">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
            <h1 className="text-sm font-semibold tracking-wide">Workcity Chat</h1>
            <button
              className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              onClick={() => setDark(!dark)}
              aria-label="Toggle Theme"
            >
              <span>{dark ? '☀️' : '🌙'}</span>
              <span>{dark ? 'Light' : 'Dark'} mode</span>
            </button>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-4">{children}</main>
      </body>
    </html>
  );
}
