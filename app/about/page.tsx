import AboutView from "../_views/AboutView";
import { pageMetadata } from "../_i18n/meta";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return <AboutView lang="en" />;
}
