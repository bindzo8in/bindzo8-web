"use client";

import { lazy, Suspense, useState } from "react";
import { Button } from "@/components/ui/button";

const QuoteModal = lazy(() => import("@/components/contact-model"));

export default function LazyQuoteModal() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className="fixed right-0 top-1/2 z-[9999] hidden h-[42px] w-[120px] -translate-y-1/2 translate-x-[39px] -rotate-90 items-center justify-center rounded-b-[0px] bg-gradient-to-r from-[#E7325C] to-[#EF8030] font-[var(--font-space-grotesk)] text-[14px] font-semibold text-[#f2efe9] shadow-lg transition hover:opacity-90 sm:flex"
      >
        Get Quote
      </Button>
      {loaded && (
        <Suspense fallback={null}>
          <QuoteModal
            open={open}
            onOpenChange={setOpen}
            showTrigger={false}
          />
        </Suspense>
      )}
    </>
  );
}
