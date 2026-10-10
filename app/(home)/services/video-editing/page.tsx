import { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema } from "@/components/seo/Schemas";

// New Components
import VideoHero from "./components/VideoHero";
import VideoServices from "./components/VideoServices";
import EditingTimeline from "./components/EditingTimeline";
import BeforeAfterShowcase from "./components/BeforeAfterShowcase";
import VideoPortfolio from "./components/VideoPortfolio";
import EditingProcess from "./components/EditingProcess";
import VideoCTA from "./components/VideoCTA";

export const metadata: Metadata = {
  title: "Video Editing Services | Premium Cinematic Edits",
  description: "High-quality video editing for social media, ads, events, and branding. We turn raw footage into compelling stories that captivate and drive results.",
  alternates: {
    canonical: "/services/video-editing",
  },
};

const Page = () => {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-black text-white">
      <JsonLd data={getServiceSchema("Video Editing", "High-quality edits for social media, ads, events & branding.")} />
      <VideoHero />
      <VideoServices />
      <EditingTimeline />
      <BeforeAfterShowcase />
      <VideoPortfolio />
      <EditingProcess />
      <VideoCTA />
    </main>
  );
};

export default Page;