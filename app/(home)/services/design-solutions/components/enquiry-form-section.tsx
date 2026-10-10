"use client";

import { useState, useRef } from "react";
import { toast } from "sonner";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Edit2,
  Sparkles,
  Layers,
  Box,
  Share2,
  Monitor,
  Printer,
  Calendar,
  Clock,
  DollarSign,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { sendContactMails } from "@/lib/contact-email";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FormData {
  // Step 1
  name: string;
  brandName: string;
  email: string;
  phone: string;
  contactMethod: string;
  // Step 2
  services: string[];
  description: string;
  targetAudience: string;
  industry: string;
  referenceLink: string;
  // Step 3
  budgetRange: string;
  timeline: string;
  startPreference: string;
  // Step 4
  consent: boolean;
}

const initialForm: FormData = {
  name: "",
  brandName: "",
  email: "",
  phone: "",
  contactMethod: "Email",
  services: ["Brand & Visual Identity"],
  description: "",
  targetAudience: "",
  industry: "",
  referenceLink: "",
  budgetRange: "₹50,000 – ₹1,50,000",
  timeline: "2 – 4 Weeks",
  startPreference: "Immediately",
  consent: true,
};

const SERVICE_OPTIONS = [
  "Logo & Brand Mark",
  "Brand & Visual Identity",
  "Packaging & Label Design",
  "Social Media Content Kit",
  "Brochures & Catalogues",
  "Advertising & Campaign Creatives",
  "UI/UX & Web Design",
  "Motion Graphics & 3D Stills",
  "Print Collateral & Merch",
];

const BUDGET_OPTIONS = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Flexible / Custom Scope",
];

const TIMELINE_OPTIONS = [
  "Urgent (< 2 Weeks)",
  "2 – 4 Weeks",
  "1 – 2 Months",
  "Ongoing Retainer",
];

const START_OPTIONS = [
  "Immediately",
  "Within 2 Weeks",
  "Next Month",
  "Planning Phase",
];

export const EnquiryFormSection = () => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    gsap.fromTo(
      ".enquiry-header",
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );
  }, { scope: containerRef });

  const validateStep = (s: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (s === 1) {
      if (!formData.name.trim()) newErrors.name = "Full name is required.";
      if (!formData.email.trim()) {
        newErrors.email = "Email address is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (s === 2) {
      if (formData.services.length === 0) {
        newErrors.services = "Please select at least one design service.";
      }
      if (!formData.description.trim() || formData.description.length < 10) {
        newErrors.description = "Please describe your project (minimum 10 characters).";
      }
    }

    if (s === 4) {
      if (!formData.consent) {
        newErrors.consent = "Please acknowledge consent to receive communication.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const toggleService = (srv: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(srv);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== srv)
          : [...prev.services, srv],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    try {
      const fullMessage = [
        `Brand / Business: ${formData.brandName || "N/A"}`,
        `Preferred Contact: ${formData.contactMethod}`,
        `Target Audience: ${formData.targetAudience || "N/A"}`,
        `Industry: ${formData.industry || "N/A"}`,
        `Reference Link: ${formData.referenceLink || "N/A"}`,
        `Budget Tier: ${formData.budgetRange}`,
        `Timeline: ${formData.timeline}`,
        `Start Date: ${formData.startPreference}`,
        `\nProject Description:\n${formData.description}`,
      ].join("\n");

      await sendContactMails({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        message: fullMessage,
        services: formData.services,
        description: formData.description,
      });

      setIsSuccess(true);
      toast.success("Design enquiry submitted successfully!", {
        description: "Our creative director will review your brief within 24 hours.",
      });
    } catch (err) {
      console.error("Enquiry form submission failed:", err);
      toast.error("Failed to submit enquiry.", {
        description: "Please check your network connection or email us directly at bindzo8in@gmail.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={containerRef}
      id="enquiry"
      className="relative w-full py-24 md:py-32 bg-[#0a0a0f] text-white px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-[#E7325C]/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#EF8030]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full font-kumbh relative z-10">
        
        {/* Section Header */}
        <div className="enquiry-header text-center mb-16 md:mb-20">
          <p className="text-[#E7325C] text-xs sm:text-sm font-bold tracking-[0.22em] uppercase mb-4">
            START YOUR PROJECT
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            HAVE A DESIGN PROJECT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E7325C] to-[#EF8030]">
              IN MIND?
            </span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-light">
            Tell us what you're building. We'll review your requirements and help you identify the right creative direction.
          </p>
        </div>

        {/* Multi-Step Card */}
        <div className="rounded-3xl bg-white/[0.02] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-2xl backdrop-blur-xl">
          
          {/* Step Indicator Bar */}
          {!isSuccess && (
            <div className="mb-10">
              <div className="flex items-center justify-between mb-3 text-xs font-mono font-bold tracking-wider">
                <span className="text-[#E7325C]">STEP 0{step} OF 04</span>
                <span className="text-white/40">
                  {step === 1 && "CONTACT DETAILS"}
                  {step === 2 && "PROJECT REQUIREMENTS"}
                  {step === 3 && "BUDGET & TIMELINE"}
                  {step === 4 && "FINAL REVIEW"}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E7325C] to-[#EF8030] transition-all duration-500 ease-out"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Form State Views */}
          {isSuccess ? (
            /* Success State */
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#E7325C] to-[#EF8030] flex items-center justify-center text-white mb-6 shadow-[0_0_40px_rgba(231,50,92,0.5)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-3">
                Enquiry Successfully Received!
              </h3>
              <p className="text-white/70 text-base max-w-md mx-auto mb-8 font-light leading-relaxed">
                Thank you, <strong className="text-white">{formData.name}</strong>. Our senior creative team is already reviewing your brief. We will reach out to you via <strong className="text-white">{formData.contactMethod}</strong> within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFormData(initialForm);
                  setStep(1);
                  setIsSuccess(false);
                }}
                className="px-8 py-3.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white transition-all border border-white/15"
              >
                Submit Another Project
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: Contact Details */}
              {step === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Full Name <span className="text-[#E7325C]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border ${
                          errors.name ? "border-red-500" : "border-white/10 focus:border-[#E7325C]"
                        } text-white placeholder:text-white/30 text-sm focus:outline-none transition-colors`}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Brand / Business Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Health"
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#E7325C] text-white placeholder:text-white/30 text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Email Address <span className="text-[#E7325C]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="rahul@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl bg-white/5 border ${
                          errors.email ? "border-red-500" : "border-white/10 focus:border-[#E7325C]"
                        } text-white placeholder:text-white/30 text-sm focus:outline-none transition-colors`}
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Phone or WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 focus:border-[#E7325C] text-white placeholder:text-white/30 text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                      Preferred Contact Channel
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["Email", "WhatsApp", "Phone Call"].map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setFormData({ ...formData, contactMethod: method })}
                          className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all ${
                            formData.contactMethod === method
                              ? "bg-[#E7325C] text-white border border-[#E7325C]"
                              : "bg-white/5 text-white/60 hover:text-white border border-white/10"
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Project Requirements */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-3">
                      Select Design Services (Multi-Select) <span className="text-[#E7325C]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {SERVICE_OPTIONS.map((srv) => {
                        const isSelected = formData.services.includes(srv);
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => toggleService(srv)}
                            className={`p-3 rounded-xl text-xs font-semibold text-left transition-all flex items-center justify-between border ${
                              isSelected
                                ? "bg-[#E7325C]/20 border-[#E7325C] text-white shadow-sm"
                                : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/[0.08]"
                            }`}
                          >
                            <span>{srv}</span>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                                isSelected ? "bg-[#E7325C] text-white" : "border border-white/20"
                              }`}
                            >
                              {isSelected ? "✓" : ""}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && <p className="text-red-400 text-xs mt-2">{errors.services}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                      Project Description & Scope <span className="text-[#E7325C]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us what you're creating, key deliverables required, and what problems you want the design to solve..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                        errors.description ? "border-red-500" : "border-white/10 focus:border-[#E7325C]"
                      } text-white placeholder:text-white/30 text-sm focus:outline-none transition-colors resize-none`}
                    />
                    {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Target Audience
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Gen-Z, B2B Founders"
                        value={formData.targetAudience}
                        onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Industry / Sector
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. FMCG, SaaS, Health"
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-2">
                        Reference Link / Moodboard
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={formData.referenceLink}
                        onChange={(e) => setFormData({ ...formData, referenceLink: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Budget and Timeline */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-3">
                      Estimated Project Budget Tier
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {BUDGET_OPTIONS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setFormData({ ...formData, budgetRange: tier })}
                          className={`p-3.5 rounded-xl text-xs font-bold text-center transition-all border ${
                            formData.budgetRange === tier
                              ? "bg-[#E7325C] text-white border-[#E7325C] shadow-[0_0_15px_rgba(231,50,92,0.4)]"
                              : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/[0.08]"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-3">
                        Expected Delivery Timeline
                      </label>
                      <div className="space-y-2">
                        {TIMELINE_OPTIONS.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeline: time })}
                            className={`w-full p-3 rounded-xl text-xs font-semibold text-left transition-all flex items-center justify-between border ${
                              formData.timeline === time
                                ? "bg-white/10 border-[#E7325C] text-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                            }`}
                          >
                            <span>{time}</span>
                            {formData.timeline === time && <span className="text-[#E7325C]">●</span>}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-white/80 uppercase tracking-wider mb-3">
                        Project Kickoff Preference
                      </label>
                      <div className="space-y-2">
                        {START_OPTIONS.map((start) => (
                          <button
                            key={start}
                            type="button"
                            onClick={() => setFormData({ ...formData, startPreference: start })}
                            className={`w-full p-3 rounded-xl text-xs font-semibold text-left transition-all flex items-center justify-between border ${
                              formData.startPreference === start
                                ? "bg-white/10 border-[#E7325C] text-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                            }`}
                          >
                            <span>{start}</span>
                            {formData.startPreference === start && <span className="text-[#E7325C]">●</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Final Review & Confirmation */}
              {step === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-4 text-sm">
                    
                    {/* Header with Edit Link */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="font-bold text-white text-base">Enquiry Summary</span>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-mono text-[#E7325C] hover:text-[#EF8030] flex items-center gap-1 font-bold uppercase"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit Details</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light">
                      <div>
                        <span className="text-white/40 block uppercase font-mono">Client</span>
                        <strong className="text-white font-medium">{formData.name}</strong> ({formData.brandName || "Brand Not Stated"})
                      </div>
                      <div>
                        <span className="text-white/40 block uppercase font-mono">Contact Via</span>
                        <strong className="text-white font-medium">{formData.email}</strong> ({formData.contactMethod})
                      </div>
                      <div>
                        <span className="text-white/40 block uppercase font-mono">Budget & Timeline</span>
                        <strong className="text-white font-medium">{formData.budgetRange}</strong> · {formData.timeline}
                      </div>
                      <div>
                        <span className="text-white/40 block uppercase font-mono">Kickoff Target</span>
                        <strong className="text-white font-medium">{formData.startPreference}</strong>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10">
                      <span className="text-white/40 text-xs block uppercase font-mono mb-2">Services Requested</span>
                      <div className="flex flex-wrap gap-1.5">
                        {formData.services.map((s, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-md bg-[#E7325C]/15 border border-[#E7325C]/30 text-white text-xs font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 text-xs text-white/70">
                      <span className="text-white/40 block uppercase font-mono mb-1">Brief Summary</span>
                      <p className="line-clamp-3 italic">"{formData.description}"</p>
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                        className="mt-1 accent-[#E7325C] w-4 h-4 rounded cursor-pointer"
                      />
                      <span className="text-xs text-white/70 leading-relaxed">
                        I confirm that the details provided are accurate, and I agree to receive project correspondence and creative proposals from Design Hub (Bindzo 8 Private Limited).
                      </span>
                    </label>
                    {errors.consent && <p className="text-red-400 text-xs mt-1.5">{errors.consent}</p>}
                  </div>
                </div>
              )}

              {/* Navigation Action Buttons */}
              <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#E7325C] to-[#EF8030] shadow-[0_0_20px_rgba(231,50,92,0.35)] hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2.5 px-9 py-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#E7325C] to-[#EF8030] shadow-[0_0_30px_rgba(231,50,92,0.5)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Brief...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Project Brief</span>
                      </>
                    )}
                  </button>
                )}
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
