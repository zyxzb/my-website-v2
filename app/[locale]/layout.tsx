import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { Toaster } from 'react-hot-toast';

import Header from '@/app/components/Header';
import Nav from '@/app/components/Nav';
import ThemeScript from '@/app/components/ThemeScript';
import { inconsolata } from '@/fonts/fonts';
import { routing } from '@/i18n/routing';
import ThemeProvider from '@/providers/ThemeProvider';

import '@/app/globals.css';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'React / FrontEnd Developer',
  description:
    'React and Next.js developer services in Warsaw and remotely ✔️ Boost your project with high-quality FrontEnd expertise ⚡ Let&apos;s find the best solution for your business',
};

export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

const RootLayout = async ({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.JSX.Element> => {
  const locale = await getLocale();

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${inconsolata.className} bg-white text-darkBlue transition-colors duration-500 dark:bg-darkBlue dark:text-white`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <Header />
            <div className='relative mx-auto flex w-full max-w-screen-2xl tracking-wide'>
              <Nav />
              <main className='h-100dvh w-full overflow-auto px-3 pb-[40px] pt-24 md:px-6'>
                {children}
              </main>
            </div>
            <Toaster />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
