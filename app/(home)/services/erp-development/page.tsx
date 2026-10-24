import PendingServicePage from "../components/pending-service-page";
import { createServiceMetadata, pendingServices } from "../components/pending-service-content";

const service = pendingServices["erp-development"];

export const metadata = createServiceMetadata(service);

export default function ERPDevelopmentPage() {
  return <PendingServicePage service={service} />;
}
