import { notFound } from "next/navigation";
import MenuView from "../../_views/MenuView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/menu", lang) : {};
}

export default async function MenuPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <MenuView lang={lang} />;
}
