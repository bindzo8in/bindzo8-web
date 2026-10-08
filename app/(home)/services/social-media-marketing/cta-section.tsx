import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="bg-black py-16 pb-32 text-white">
      <div className="container mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden bg-[#1a1a1a] p-12 lg:p-16 flex flex-col md:flex-row justify-between items-center gap-8 border border-white/10 shadow-[0_0_50px_rgba(249,115,22,0.15)]">
          {/* Decorative gradients matching megaphone aesthetic */}
          <div className="absolute -right-20 -bottom-40 w-96 h-96 bg-[#d9480f] opacity-30 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-[#1a1a1a]/80 pointer-events-none" />

          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Grow Your Brand?</h2>
            <p className="text-gray-300">Get a free marketing audit and discover new opportunities.</p>
          </div>
          
          <div className="relative z-10">
            <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-8 py-6 text-base font-semibold transition-all">
              Get Free Audit <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
