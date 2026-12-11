import { notFound } from "next/navigation";
import FranchisingView from "../../_views/FranchisingView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/franchising", lang) : {};
}

export default async function FranchisingPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <FranchisingView lang={lang} />;
}
