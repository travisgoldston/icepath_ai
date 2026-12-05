import ServiceView from "@/components/ServiceView";
import { serviceBySlug, serviceMetadata } from "@/lib/services";

const service = serviceBySlug("website-care");
export const metadata = serviceMetadata(service);

export default function WebsiteCarePage() {
  return <ServiceView service={service} />;
}
