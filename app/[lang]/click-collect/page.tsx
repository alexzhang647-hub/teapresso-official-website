import { notFound } from "next/navigation";
import ClickCollectView from "../../_views/ClickCollectView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/click-collect", lang) : {};
}

export default async function ClickCollectPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ClickCollectView lang={lang} />;
}
