import { type Locale } from "@/i18n-config";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">
        {lang === "en" ? "About Us" : "关于我们"}
      </h1>
      <p className="text-lg">
        {lang === "en"
          ? "This is the about page. Learn more about our company and mission."
          : "这是关于页面。了解更多关于我们公司和使命的信息。"}
      </p>
    </div>
  );
}
