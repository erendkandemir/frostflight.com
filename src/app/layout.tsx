import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Penny Road Sigmas | Top 5 Opps',
  description: 'The unofficial Penny Road Sigmas top five opp ranking. Frostflight, repurposed.',
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
