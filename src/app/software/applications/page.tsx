import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { software } from "@/lib/site";

export const metadata = serviceMetadata(software.applications);

export default function Page() {
  return <ServicePage service={software.applications} />;
}
