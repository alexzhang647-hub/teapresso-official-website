import MenuView from "../_views/MenuView";
import { pageMetadata } from "../_i18n/meta";

export const metadata = pageMetadata("/menu");

export default function MenuPage() {
  return <MenuView lang="en" />;
}
