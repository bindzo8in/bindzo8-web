import React from "react";
import ContactForm from "./form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Bindzo 8 for your technology and marketing needs. We are here to help you grow your business with expert solutions.",
  alternates: {
    canonical: "/contact",
  },
};

function Page() {
  return (
    <main className="font-kumbh bg-[#0b0b0c] pt-20 md:pt-24">
      <header>
        <h1 className="text-3xl md:text-5xl font-bold mb-6 text-[#EF8030] text-center tracking-tight">Contact Us</h1>
      </header>

      <section className="py-8 md:py-16">
        <ContactForm />
      </section>

      <section className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2577730069474!2d76.9687217!3d11.0192763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8a4c9a5afd9a8d5f%3A0x158c73467daac0ca!2sBINDZO%208%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1792852014590!5m2!1sen!2sin"
          title="BINDZO 8 PRIVATE LIMITED location on Google Maps"
          className="h-[300px] w-full border-0 md:h-[400px] lg:h-[500px]"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
    </main>
  );
}

export default Page;