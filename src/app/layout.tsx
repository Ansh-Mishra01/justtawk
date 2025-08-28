import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import { RegionProvider } from '@/hooks/useRegion';

export const metadata: Metadata = {
  title: 'Justtawk Mobile',
  description: 'India’s First Subscription-Based Customer Communication Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-neutral-100 dark:bg-neutral-900">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <RegionProvider>
          <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col bg-background shadow-2xl">
            <Header />
            <main className="flex-1 overflow-y-auto pb-24 pt-16">
              {children}
            </main>
            <BottomNav />
            <Toaster />
          </div>
        </RegionProvider>
      </body>
    </html>
  );
}
