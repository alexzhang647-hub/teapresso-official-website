import FranchisingView from "../_views/FranchisingView";
import { pageMetadata } from "../_i18n/meta";

export const metadata = pageMetadata("/franchising");

export default function FranchisingPage() {
  return <FranchisingView lang="en" />;
}
