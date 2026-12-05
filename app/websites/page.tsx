import ServiceView from "@/components/ServiceView";
import { serviceBySlug, serviceMetadata } from "@/lib/services";

const service = serviceBySlug("websites");
export const metadata = serviceMetadata(service);

export default function WebsitesPage() {
  return <ServiceView service={service} />;
}
