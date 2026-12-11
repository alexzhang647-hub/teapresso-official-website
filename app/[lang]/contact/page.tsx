import { notFound } from "next/navigation";
import ContactView from "../../_views/ContactView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/contact", lang) : {};
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <ContactView lang={lang} />;
}
