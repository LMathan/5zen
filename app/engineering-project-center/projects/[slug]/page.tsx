import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertTriangle, Cpu, Layers } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { engineeringProjects } from "@/data/engineering";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return engineeringProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = engineeringProjects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} | ${project.category}`,
    description: project.shortExplanation,
    alternates: {
      canonical: `https://5zentech.com/engineering-project-center/projects/${project.slug}`,
    },
  };
}

export default async function EngineeringProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = engineeringProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = engineeringProjects
    .filter((p) => p.slug !== project.slug && p.domain === project.domain)
    .slice(0, 2);

  return (
    <div className="bg-white">
      <section className="pt-10 pb-12 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Project Support", href: "/engineering-project-center" },
              { label: project.title },
            ]}
            className="mb-6"
          />

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EEF6FF] text-[#1677FF]">
              {project.category}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#DCE7F5] text-[#071A3A]">
              {project.domain}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#DCE7F5] text-[#52627A]">
              Status: {project.status}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-[#DCE7F5] text-[#52627A]">
              Level: {project.difficulty}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#071A3A] tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-6">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#DCE7F5] text-[#071A3A]"
              >
                {tech}
              </span>
            ))}
          </div>

          <Link
            href={`/contact?type=Student+Project+Enquiry&project=${encodeURIComponent(project.title)}`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
          >
            Enquire About This Project
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-2">
                Problem Statement
              </h2>
              <p className="text-sm text-[#52627A] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-2">
                Proposed Solution
              </h2>
              <p className="text-sm text-[#52627A] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          {/* System Architecture */}
          <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
            <div className="flex items-center gap-2 text-[#1677FF] mb-2">
              <Layers className="w-5 h-5" />
              <h2 className="text-lg font-bold text-[#071A3A]">
                System Architecture
              </h2>
            </div>
            <p className="text-sm sm:text-base font-medium text-[#071A3A] bg-[#F7FAFF] p-4 rounded-xl border border-[#DCE7F5]">
              {project.systemArchitecture}
            </p>
          </div>

          {/* How It Works */}
          <div>
            <h2 className="text-xl font-bold text-[#071A3A] mb-4">
              How the System Works
            </h2>
            <ol className="space-y-3">
              {project.howItWorks.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#F7FAFF] border border-[#DCE7F5]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#1677FF] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm text-[#071A3A]">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Hardware & Software Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-5 h-5 text-[#1677FF]" />
                <h2 className="text-lg font-bold text-[#071A3A]">
                  Hardware Requirements
                </h2>
              </div>
              <ul className="space-y-2">
                {project.hardwareRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#52627A]">
                    <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-3">
                Software Requirements
              </h2>
              <ul className="space-y-2">
                {project.softwareRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#52627A]">
                    <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Methodology & Development Stages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-3">
                Working Methodology
              </h2>
              <ul className="space-y-2 text-sm text-[#52627A]">
                {project.workingMethodology.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-3">
                Development Stages
              </h2>
              <ul className="space-y-2 text-sm text-[#52627A]">
                {project.developmentStages.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Learning Outcomes & Applications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-3">
                Expected Learning Outcomes
              </h2>
              <ul className="space-y-2 text-sm text-[#52627A]">
                {project.learningOutcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-3">
                Applications
              </h2>
              <ul className="space-y-2 text-sm text-[#52627A]">
                {project.applications.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Testing & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#DCE7F5]">
              <h2 className="text-lg font-bold text-[#071A3A] mb-2">
                Testing &amp; Validation Approach
              </h2>
              <p className="text-sm text-[#52627A] leading-relaxed">
                {project.testingApproach}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
              <div className="flex items-center gap-2 text-[#B45309] mb-2">
                <AlertTriangle className="w-5 h-5" />
                <h2 className="text-lg font-bold">Project Limitations</h2>
              </div>
              <p className="text-sm text-[#78350F] leading-relaxed">
                {project.limitations}
              </p>
            </div>
          </div>

          {/* FAQs */}
          {project.faqs.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-[#071A3A] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {project.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-5 rounded-xl bg-[#F7FAFF] border border-[#DCE7F5]"
                  >
                    <h3 className="font-bold text-[#071A3A] mb-1">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-[#52627A]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-[#071A3A] mb-4">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/engineering-project-center/projects/${rel.slug}`}
                    className="p-5 rounded-xl bg-white border border-[#DCE7F5] hover:border-[#1677FF] transition-all"
                  >
                    <span className="text-xs font-bold text-[#1677FF]">
                      {rel.category}
                    </span>
                    <h3 className="font-bold text-[#071A3A] mt-1 mb-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#52627A]">
                      {rel.shortExplanation}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
