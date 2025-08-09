import { getDictionary } from "@/get-dictionary";

export default async function Page({
  params,
}: {
  params: Promise<{ lang: "en" | "zh" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang); // en
  return (
    <div>
      <h1>{dict.products.cart}</h1>
    </div>
  );
}
