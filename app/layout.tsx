'use client';
import { useEffect, useState } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="p-2 text-right">
          <button className="text-sm underline" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'} mode</button>
        </div>
        {children}
      </body>
    </html>
  );
}