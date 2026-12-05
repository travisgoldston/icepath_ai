import ServiceView from "@/components/ServiceView";
import { serviceBySlug, serviceMetadata } from "@/lib/services";

const service = serviceBySlug("local-seo");
export const metadata = serviceMetadata(service);

export default function LocalSeoPage() {
  return <ServiceView service={service} />;
}
