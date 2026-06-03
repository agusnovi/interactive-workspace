import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Workfrom | Premium workspace rentals',
  description:
    'Rent premium work equipment with delivery in Bali and Chiang Mai.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
