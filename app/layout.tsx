import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'UNSTUCK LABS — STORE',
  description: 'Gear for founders who refuse to stay stuck. Drop-style merch from Unstuck Labs.',
  keywords: 'founders, startup, merch, unstuck labs, entrepreneur',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
