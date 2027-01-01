import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { training } from "@/lib/site";

export const metadata = serviceMetadata(training.companies);

export default function Page() {
  return <ServicePage service={training.companies} />;
}
