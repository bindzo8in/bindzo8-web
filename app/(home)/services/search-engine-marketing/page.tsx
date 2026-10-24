import PendingServicePage from "../components/pending-service-page";
import { createServiceMetadata, pendingServices } from "../components/pending-service-content";

const service = pendingServices["search-engine-marketing"];

export const metadata = createServiceMetadata(service);

export default function SearchEngineMarketingPage() {
  return <PendingServicePage service={service} />;
}
