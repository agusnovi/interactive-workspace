import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: 'Interactive Workspace By Monis',
  description: 'Design your dream workspace in Bali',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
