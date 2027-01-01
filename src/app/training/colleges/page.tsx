import { ServicePage, serviceMetadata } from "@/components/ServicePage";
import { training } from "@/lib/site";

export const metadata = serviceMetadata(training.colleges);

export default function Page() {
  return <ServicePage service={training.colleges} />;
}
