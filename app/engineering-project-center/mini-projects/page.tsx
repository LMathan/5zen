import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = {
  title: "Engineering Mini Projects | Practical Prototypes & Software Apps",
  description:
    "Explore Engineering Mini Projects across IoT, Embedded Systems, Robotics, and Software Development for semester coursework at 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/engineering-project-center/mini-projects",
  },
};

export default function MiniProjectsPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-12 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Project Support", href: "/engineering-project-center" },
              { label: "Mini Projects" },
            ]}
            className="mb-6"
          />
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
            Engineering Mini Projects
          </h1>
          <p className="text-base sm:text-lg text-[#52627A] max-w-3xl leading-relaxed mb-6">
            Compact, hands-on engineering mini projects designed to build
            practical skills in embedded systems, robotics, and software
            development.
          </p>
          <Link
            href="/engineering-project-center/final-year-projects"
            className="text-sm font-semibold text-[#1677FF] hover:text-[#0D2854]"
          >
            Looking for capstone projects? View Final Year Projects →
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectExplorer initialCategory="Mini Projects" />
        </div>
      </section>
    </div>
  );
}
