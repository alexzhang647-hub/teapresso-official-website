import HomeView from "./_views/HomeView";
import { pageMetadata } from "./_i18n/meta";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return <HomeView lang="en" />;
}
