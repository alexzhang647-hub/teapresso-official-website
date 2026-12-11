import ContactView from "../_views/ContactView";
import { pageMetadata } from "../_i18n/meta";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return <ContactView lang="en" />;
}
