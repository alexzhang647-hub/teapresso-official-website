import { notFound } from "next/navigation";
import HomeView from "../_views/HomeView";
import { isLocale } from "../_i18n/config";
import { pageMetadata } from "../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/", lang) : {};
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <HomeView lang={lang} />;
}
