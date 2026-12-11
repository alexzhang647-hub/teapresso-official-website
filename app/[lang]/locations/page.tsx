import { notFound } from "next/navigation";
import LocationsView from "../../_views/LocationsView";
import { isLocale } from "../../_i18n/config";
import { pageMetadata } from "../../_i18n/meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata("/locations", lang) : {};
}

export default async function LocationsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LocationsView lang={lang} />;
}
