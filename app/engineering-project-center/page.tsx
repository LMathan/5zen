import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectExplorer from "@/components/ProjectExplorer";
import ProjectFinder from "@/components/ProjectFinder";
import { engineeringDomains } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Engineering College Project Support | Final Year & Mini Projects",
  description:
    "Explore Final Year Projects and Mini Projects across IoT, Embedded Systems, AI/ML, Biomedical, Robotics, and Software Development at 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/engineering-project-center",
  },
};

export default function EngineeringProjectCenterPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-14 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Engineering College Project Support" },
            ]}
            className="mb-6"
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF6FF] text-[#1677FF] mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>Division 01 — Academic Project Support</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
              Engineering College Project Support
            </h1>
            <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-8">
              Structured engineering guidance, system architecture, and hands-on
              development support for Final Year Projects and Mini Projects.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/engineering-project-center/final-year-projects"
                className="p-5 rounded-2xl bg-white border border-[#DCE7F5] hover:border-[#1677FF] shadow-soft transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-bold text-[#071A3A] group-hover:text-[#1677FF]">
                    Final Year Projects
                  </h2>
                  <ArrowRight className="w-4 h-4 text-[#1677FF]" />
                </div>
                <p className="text-sm text-[#52627A]">
                  In-depth capstone architectures, hardware-software integration,
                  validation, and technical documentation.
                </p>
              </Link>
              <Link
                href="/engineering-project-center/mini-projects"
                className="p-5 rounded-2xl bg-white border border-[#DCE7F5] hover:border-[#1677FF] shadow-soft transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg font-bold text-[#071A3A] group-hover:text-[#1677FF]">
                    Mini Projects
                  </h2>
                  <ArrowRight className="w-4 h-4 text-[#1677FF]" />
                </div>
                <p className="text-sm text-[#52627A]">
                  Focused, practical prototypes designed for semester coursework
                  and foundational hands-on learning.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Explorer */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-2">
              Project Explorer
            </h2>
            <p className="text-[#52627A]">
              Filter by project category, technology domain, department, or
              complexity level.
            </p>
          </div>
          <ProjectExplorer />
        </div>
      </section>

      {/* Project Finder */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectFinder />
        </div>
      </section>

      {/* Domains Overview */}
      <section className="py-14 bg-[#F7FAFF] border-t border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#071A3A] mb-6">
            Technology Domains
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {engineeringDomains.map((d) => (
              <div
                key={d.slug}
                className="p-5 rounded-xl bg-white border border-[#DCE7F5]"
              >
                <h3 className="font-bold text-[#071A3A] mb-1">{d.name}</h3>
                <p className="text-sm text-[#52627A]">{d.description}</p>
              </div>
            ))}
          </div>

          {/* Academic Integrity Note */}
          <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5] flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-[#1677FF] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-[#071A3A] mb-1">
                Academic Integrity &amp; Practical Learning
              </h3>
              <p className="text-sm text-[#52627A] leading-relaxed">
                5ZEN Technologies positions project support as engineering
                guidance, hands-on development, and practical learning. Students
                are encouraged to understand, participate in, and demonstrate
                their own projects. Biomedical prototypes are strictly
                educational and are not clinically validated medical devices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
