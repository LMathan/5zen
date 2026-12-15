import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = {
  title: "Final Year Engineering Projects | IoT, AI/ML, Biomedical & Software",
  description:
    "Explore Final Year Engineering Projects with system architecture, hardware/software requirements, and guided development support at 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/engineering-project-center/final-year-projects",
  },
};

export default function FinalYearProjectsPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-12 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Project Support", href: "/engineering-project-center" },
              { label: "Final Year Projects" },
            ]}
            className="mb-6"
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
            Final Year Projects
          </h1>
          <p className="text-base sm:text-lg text-[#52627A] max-w-3xl leading-relaxed mb-6">
            Capstone engineering projects with complete system architecture,
            hardware-software integration, testing methodology, and technical
            documentation.
          </p>
          <Link
            href="/engineering-project-center/mini-projects"
            className="text-sm font-semibold text-[#1677FF] hover:text-[#0D2854]"
          >
            Looking for semester coursework? View Mini Projects →
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectExplorer initialCategory="Final Year Projects" />
        </div>
      </section>
    </div>
  );
}
