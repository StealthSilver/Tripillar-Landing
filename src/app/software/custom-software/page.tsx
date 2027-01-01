import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { software } from "@/lib/site";

export const metadata = serviceMetadata(software.custom);

export default function Page() {
  return <ServicePage service={software.custom} />;
}
