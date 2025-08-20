// app/layout.tsx
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import AppThemeProvider from '../src/components/layout/AppThemeProvider';
import Navbar from '@/src/components/layout/Navbar';

const geistSans = Geist({ subsets: ['latin'] });
const geistMono = Geist_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Coding Test App',
  description: 'Platform for coding problems and tests',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} ${geistMono.className}`}>
        <AppThemeProvider>
          <Navbar />
          {children}
        </AppThemeProvider>
      </body>
    </html>
  );
}
