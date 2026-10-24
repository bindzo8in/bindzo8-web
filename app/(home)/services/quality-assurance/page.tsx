import PendingServicePage from "../components/pending-service-page";
import { createServiceMetadata, pendingServices } from "../components/pending-service-content";

const service = pendingServices["quality-assurance"];

export const metadata = createServiceMetadata(service);

export default function QualityAssurancePage() {
  return <PendingServicePage service={service} />;
}
