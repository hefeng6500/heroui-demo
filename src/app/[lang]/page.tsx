import { getDictionary } from "@/get-dictionary";
import { Button, ButtonGroup } from "@heroui/button";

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
      <div className="flex justify-center">
        <Button color="primary">Button</Button>;
      </div>
    </div>
  );
}
