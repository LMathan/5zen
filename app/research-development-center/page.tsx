import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Research & Development Center | Prototyping, PoC & Product R&D",
  description:
    "5ZEN Technologies Research & Development Center supports hardware development, embedded systems, AI/ML, electronics prototyping, and proof-of-concept builds.",
  alternates: {
    canonical: "https://5zentech.com/research-development-center",
  },
};

const capabilities = [
  "Research and Development",
  "Product Development",
  "Hardware Development",
  "Embedded Systems",
  "IoT Systems",
  "AI and Machine Learning",
  "Software Engineering",
  "Electronics Prototyping",
  "Proof of Concept (PoC) Development",
  "Hardware / Software Integration",
  "Testing and Validation",
  "Technical Documentation",
];

const rdWorkflow = [
  { step: "01", title: "Requirement Discovery", desc: "Define technical objectives, constraints, and target use cases." },
  { step: "02", title: "Technical Feasibility", desc: "Evaluate component availability, architecture options, and risks." },
  { step: "03", title: "Architecture & Planning", desc: "Design hardware schematics, firmware modules, and software APIs." },
  { step: "04", title: "Prototype Development", desc: "Build initial hardware/software proof-of-concept iterations." },
  { step: "05", title: "Integration", desc: "Connect sensors, controllers, firmware, and cloud/application layers." },
  { step: "06", title: "Testing & Validation", desc: "Verify functional behavior, edge cases, and reliability." },
  { step: "07", title: "Documentation & Handover", desc: "Deliver schematics, source code, and technical documentation." },
];

export default function ResearchDevelopmentCenterPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-14 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Research & Development Center" },
            ]}
            className="mb-6"
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF6FF] text-[#1677FF] mb-4">
              <FlaskConical className="w-4 h-4" />
              <span>Division 04 — Research &amp; Development Center</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
              Research &amp; Development Center
            </h1>
            <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-8">
              Dedicated to deeper technical development, proof-of-concept builds,
              electronics prototyping, and hardware-software integration for
              researchers, innovators, startups, and product teams.
            </p>
            <Link
              href="/contact?type=Research+%26+Development+Consultation"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
            >
              Discuss an R&amp;D Requirement
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-3">
              R&amp;D Capability Areas
            </h2>
            <p className="text-[#52627A]">
              Distinct from academic student project support, our R&amp;D Center
              focuses on custom product engineering, prototyping, and technical
              validation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-3 p-4 rounded-xl bg-[#F7FAFF] border border-[#DCE7F5] text-sm font-semibold text-[#071A3A]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F7FAFF] border-t border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-8">
            R&amp;D Development Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {rdWorkflow.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl bg-white border border-[#DCE7F5]"
              >
                <span className="text-xs font-extrabold text-[#1677FF] bg-[#EEF6FF] px-2.5 py-1 rounded-md">
                  Step {item.step}
                </span>
                <h3 className="font-bold text-[#071A3A] mt-3 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52627A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* R&D FAQs (AEO) */}
      <section className="py-14 bg-white border-t border-[#DCE7F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#071A3A] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "What services are included in the Research & Development Center?",
                a: "We support research and development, product development, hardware and embedded systems development, IoT systems, AI/ML integration, electronics prototyping, proof-of-concept (PoC) builds, testing, and technical documentation.",
              },
              {
                q: "How is the R&D Center different from Engineering College Project Support?",
                a: "Engineering College Project Support serves academic student requirements (Final Year and Mini Projects), whereas the Research & Development Center serves deeper technical development, PoC builds, and product R&D for researchers, startups, and businesses.",
              },
              {
                q: "Can businesses approach 5ZEN for technical feasibility evaluation?",
                a: "Yes. Our R&D workflow begins with requirement discovery and technical feasibility evaluation to assess architecture options, component availability, and integration risks before prototype development.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]"
              >
                <h3 className="font-bold text-[#071A3A] mb-2">{faq.q}</h3>
                <p className="text-sm text-[#52627A] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
