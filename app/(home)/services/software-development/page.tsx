import PendingServicePage from "../components/pending-service-page";
import { createServiceMetadata, pendingServices } from "../components/pending-service-content";

const service = pendingServices["software-development"];

export const metadata = createServiceMetadata(service);

export default function SoftwareDevelopmentPage() {
  return <PendingServicePage service={service} />;
}
