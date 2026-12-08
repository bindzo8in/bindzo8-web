"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";

const Chatbot = dynamic(() => import("@/components/chatbot"), {
  ssr: false,
  loading: () => null,
});

export default function LazyChatbot() {
  const [isLoaded, setIsLoaded] = useState(false);

  if (isLoaded) {
    return <Chatbot initiallyOpen />;
  }

  return (
    <button
      type="button"
      aria-label="Open chat"
      aria-haspopup="dialog"
      onClick={() => setIsLoaded(true)}
      className="fixed bottom-20 right-5 z-[9999] inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#E7325C] to-[#EF8030] shadow-2xl transition-all duration-300 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 lg:bottom-5"
    >
      <span className="relative h-7 w-7">
        <Image
          src="/nav_logo.png"
          alt=""
          fill
          className="object-contain brightness-0 invert"
          sizes="28px"
        />
      </span>
    </button>
  );
}
