import type { Metadata } from 'next';
import { Outfit, Roboto_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from "@/context/LanguageContext";
import ThemeRegistry from '@/lib/ThemeRegistry';
import { AuthProvider } from '@/context/AuthContext';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'UniScheduler',
  description: 'University Resource Reservation System',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${robotoMono.variable} antialiased`}>
        <LanguageProvider>
          <AuthProvider>
            <ThemeRegistry>{children}</ThemeRegistry>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}