import Image from "next/image";
import AnimatedHomeSection from "@/components/home/animated-home-section";

const clients = [
    {
        name: "Client 01",
        logo: "/img/clients/ALL LOGO POST 01.png",
    },
    {
        name: "Client 02",
        logo: "/img/clients/ALL LOGO POST 02.png",
    },
    {
        name: "Client 03",
        logo: "/img/clients/ALL LOGO POST 03.png",
    },
    {
        name: "Client 04",
        logo: "/img/clients/ALL LOGO POST 04.png",
    },
    {
        name: "Client 05",
        logo: "/img/clients/ALL LOGO POST 05.png",
    },
    {
        name: "Client 06",
        logo: "/img/clients/ALL LOGO POST 06.png",
    },
    {
        name: "Client 074",
        logo: "/img/clients/ALL LOGO POST 074.png",
    },
];

export default function ClientsSection() {
    return (
        <AnimatedHomeSection
            animation="clients"
            id="home-clients"
            className="
                w-full
                overflow-hidden
                bg-white
                py-24
                md:py-32
                lg:py-40
            "
        >
            {/* =====================================================
                INTRO
            ===================================================== */}

            <div
                className="
                    clients-content
                    mx-auto
                    w-full
                    max-w-7xl
                    px-6
                    md:px-8
                    lg:px-16
                    xl:px-32
                "
            >
                <div className="max-w-6xl">
                    <p
                        className="
                            clients-label
                            text-xs
                            font-medium
                            uppercase
                            tracking-[0.2em]
                            text-gray-600
                        "
                    >
                        Industry Standard
                    </p>

                    <h2
                        className="
                            clients-heading
                            mt-6
                            text-[clamp(4rem,10vw,9rem)]
                            font-medium
                            leading-[0.82]
                            tracking-[-0.05em]
                            text-black
                        "
                    >
                        Our Clients
                    </h2>

                    <p
                        className="
                            clients-paragraph
                            mt-10
                            max-w-2xl
                            text-base
                            leading-relaxed
                            text-gray-500
                            md:text-lg
                        "
                    >
                        We work with ambitious teams to create brands,
                        websites and digital products that turn ideas into
                        meaningful experiences and measurable results.
                    </p>
                </div>
            </div>

            {/* =====================================================
                CLIENT MARQUEE
            ===================================================== */}

            <div
                className="
                    clients-marquee
                    mt-20
                    md:mt-28
                    lg:mt-36
                "
            >
                <div className="clients-marquee-track">
                    {[false, true].map((duplicate) => (
                        <div
                            key={String(duplicate)}
                            className="clients-marquee-group"
                            aria-hidden={duplicate}
                        >
                            {clients.map((client) => (
                                <div
                                    key={`${client.name}-${String(duplicate)}`}
                                    className="
                                        group
                                        mx-8
                                        flex
                                        h-28
                                        w-52
                                        shrink-0
                                        items-center
                                        justify-center
                                        md:mx-12
                                        md:h-32
                                        md:w-60
                                        lg:mx-16
                                        lg:w-64
                                    "
                                >
                                    <Image
                                        src={client.logo}
                                        alt={duplicate ? "" : client.name}
                                        width={240}
                                        height={100}
                                        className="
                                            max-h-14
                                            w-auto
                                            max-w-[190px]
                                            object-contain
                                            grayscale
                                            opacity-45
                                            transition-all
                                            duration-500
                                            ease-out
                                            group-hover:scale-110
                                            group-hover:grayscale-0
                                            group-hover:opacity-100
                                            md:max-h-16
                                            md:max-w-[220px]
                                        "
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* =====================================================
                FOOTNOTE
            ===================================================== */}

            <div
                className="
                    mx-auto
                    mt-12
                    w-full
                    max-w-7xl
                    px-6
                    md:px-8
                    lg:px-16
                    xl:px-32
                "
            >
                <div className="border-t border-gray-200 pt-5">
                    <p className="text-xs uppercase tracking-[0.15em] text-gray-600">
                        Selected collaborations
                    </p>
                </div>
            </div>
        </AnimatedHomeSection>
    );
}