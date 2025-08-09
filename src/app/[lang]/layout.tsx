import { i18n, type Locale } from "@/i18n-config";
import HeroUIProvider from "@/components/HeroUIProvider";

export async function generateStaticParams() {
  return i18n.locales.map(locale => ({ lang: locale }));
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: Locale }>;
}>) {
  const { lang } = await params;

  return <HeroUIProvider>{children}</HeroUIProvider>;
  // return <div data-lang={lang}>{children}</div>;
}
