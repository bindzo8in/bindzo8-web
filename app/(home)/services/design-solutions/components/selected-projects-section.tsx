import FeaturedPortfolioList from "@/app/(home)/portfolio/FeaturedPortfolioList";
import { getServices } from "@/lib/repositories/project";

export async function SelectedProjectsSection() {
  const services = await getServices({ nameContains: "Design Solution" });
  const designService = services.find(
    (service) => service.slug === "design-solution",
  );

  return (
    <section
      id="portfolio"
      className="w-full border-t border-white/5 bg-[#0b0b0c] px-6 py-24 text-[#f2efe9] md:py-32"
    >
      <div className="mx-auto mb-14 w-full max-w-3xl px-5 text-center sm:px-8">
        <p className="mb-4 font-[var(--font-space-grotesk)] text-xs font-bold uppercase tracking-[0.22em] text-[#E7325C] sm:text-sm">
          DESIGN SOLUTION PORTFOLIO
        </p>
        <h2 className="mb-6 font-[var(--font-fraunces)] text-4xl font-bold text-[#f2efe9] sm:text-5xl md:text-6xl">
          Selected Design Work
        </h2>
        <p className="font-[var(--font-space-grotesk)] text-base text-[#8b8985] sm:text-lg">
          Explore our published brand identity, packaging, campaign, and graphic
          design projects.
        </p>
      </div>

      {designService ? (
        <FeaturedPortfolioList
          services={[]}
          defaultServiceId={designService.id}
          showFilters={false}
          emptyMessage="Design Solution projects will appear here when published."
        />
      ) : (
        <div className="py-20 text-center font-[var(--font-space-grotesk)] text-[#8b8985]">
          <p className="text-lg">
            The Design Solution portfolio is currently unavailable.
          </p>
        </div>
      )}
    </section>
  );
}
