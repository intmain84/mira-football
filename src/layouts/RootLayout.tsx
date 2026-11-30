import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import TakePartModalProvider from "@/components/providers/TakePartModalProvider";
import "@/app/globals.css";

export default async function RootLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const messages = await getMessages({ locale });

  return (
    <html lang={locale} className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone="Asia/Bishkek"
          formats={{}}
          now={new Date()}
        >
          <SmoothScrollProvider>
            <TakePartModalProvider>{children}</TakePartModalProvider>
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
