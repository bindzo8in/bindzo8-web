import PendingServicePage from "../components/pending-service-page";
import { createServiceMetadata, pendingServices } from "../components/pending-service-content";

const service = pendingServices["google-ads"];

export const metadata = createServiceMetadata(service);

export default function GoogleAdsPage() {
  return <PendingServicePage service={service} />;
}
