import { notFound } from "next/navigation";
import AboutView from "../../_views/AboutView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/about", lang) : {};
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <AboutView lang={lang} />;
}
