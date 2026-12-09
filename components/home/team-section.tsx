import Image from "next/image";
import type { ReactNode } from "react";
import AnimatedHomeSection from "@/components/home/animated-home-section";

const slots = [
  "left-[5%] top-[10%] w-[220px] lg:w-[300px] xl:w-[340px]",
  "right-[6%] top-[9%] w-[220px] lg:w-[300px] xl:w-[340px]",
  "bottom-[7%] right-[24%] w-[230px] lg:w-[310px] xl:w-[350px]",
  "bottom-[7%] left-[27%] w-[230px] lg:w-[310px] xl:w-[350px]",
];

const BATCH_SIZE = 4;

export default function TeamSection({
  teams,
  hideGlow = false,
  eyebrowText = "Our Team",
  titleText = "CREATIVE\nMINDS",
}: {
  teams: {
    position: string;
    id: string;
    name: string;
    mediaUrl: string;
  }[];
  hideGlow?: boolean;
  eyebrowText?: string;
  titleText?: ReactNode;
}) {
  const teamData = teams;
  const batches = Array.from(
    { length: Math.ceil(teamData.length / BATCH_SIZE) },
    (_, i) => teamData.slice(i * BATCH_SIZE, i * BATCH_SIZE + BATCH_SIZE),
  );

  return (
    <AnimatedHomeSection
      animation="team"
      animationVersion={teams.length}
      id="home-team"
      className="relative w-full overflow-hidden bg-[#0b0b0c] text-white"
    >
      <div className="hidden min-h-screen md:block">
        <div className="relative h-screen w-full overflow-hidden">
          {!hideGlow && (
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-[10%] top-[18%] h-72 w-72 rounded-full bg-[#EF8030]/20 blur-[120px]" />
              <div className="absolute bottom-[10%] right-[8%] h-96 w-96 rounded-full bg-[#E7325C]/20 blur-[140px]" />
            </div>
          )}

          <div className="absolute left-8 top-1/2 text-4xl font-light text-white/50">
            +
          </div>
          <div className="absolute bottom-10 right-10 text-4xl font-light text-white/50">
            +
          </div>

          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
            <p className="team-eyebrow mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#EF8030]">
              {eyebrowText}
            </p>
            <h2 className="team-heading pointer-events-none text-center text-[clamp(4rem,10vw,10rem)] font-medium leading-[1] tracking-[-0.04em] text-white whitespace-pre-line font-[var(--font-fraunces)]">
              {titleText}
            </h2>
          </div>

          {batches.map((batch, batchIndex) => (
            <div key={batchIndex}>
              {batch.map((member, slotIndex) => (
                <article
                  key={member.name}
                  data-batch={batchIndex}
                  data-slot={slotIndex}
                  className={`team-card absolute z-20 ${slots[slotIndex]}`}
                >
                  <div className="relative">
                    <span className="absolute -left-2 -top-2 h-5 w-5 border-l border-t border-white/70" />
                    <span className="absolute -right-2 -top-2 h-5 w-5 border-r border-t border-white/70" />

                    <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900 shadow-2xl">
                      <Image
                        src={member.mediaUrl}
                        alt={member.name}
                        fill
                        className="team-image object-cover"
                        sizes="340px"
                        loading="lazy"
                        fetchPriority="low"
                      />

                      <div className="team-info absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/90 to-transparent px-4 pb-3 pt-10 backdrop-blur-sm">
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-sm font-semibold tracking-wide">
                              {member.name}
                            </p>
                            <p className="mt-1 text-xs text-white/50">
                              {member.position}
                            </p>
                          </div>
                          <span className="text-lg text-white/40">
                            {"\u2197"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}

          <div className="absolute left-6 top-1/2 z-30 -translate-y-1/2">
            <span className="inline-block -rotate-90 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-white">
              People behind great products
            </span>
          </div>
        </div>
      </div>

      <div className="block px-6 py-24 md:hidden">
        <div className="mb-16">
          <p className="team-mobile-eyebrow mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Our Team
          </p>
          <h2 className="team-mobile-heading text-6xl font-medium leading-[0.9] tracking-[-0.06em]">
            Creative
            <br />
            {" "}
            Minds
          </h2>
        </div>

        <div className="grid gap-8">
          {teamData.map((member) => (
            <article key={member.name} className="team-mobile-card">
              <div className="relative overflow-hidden">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={member.mediaUrl}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    loading="lazy"
                    fetchPriority="low"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/70 to-transparent p-5 pt-16">
                  <p className="text-lg font-semibold">{member.name}</p>
                  <p className="mt-1 text-sm text-white/60">{member.position}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedHomeSection>
  );
}
