import './globals.css';
import { Inter } from 'next/font/google';
import SideNav from './ui/sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Acme Dashboard',
  description: 'Modern dashboard built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex min-h-screen bg-gray-50`}>
        <SideNav />
        <main className="flex-1 p-8">{children}</main>
      </body>
    </html>
  );
}
