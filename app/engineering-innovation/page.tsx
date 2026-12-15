import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Building2,
  CheckCircle2,
  Cpu,
  Wrench,
  Briefcase,
  FlaskConical,
  HelpCircle,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { engineeringDivisions, engineeringDomains } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Engineering & Innovation | Projects, Workshops, Internships & R&D",
  description:
    "Explore engineering college project support, hands-on technical workshops, practical internship programs, and research & development services at 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/engineering-innovation",
  },
  openGraph: {
    title: "Engineering & Innovation | 5ZEN Technologies",
    description:
      "From Engineering Ideas to Real-World Innovation. Project support, workshops, internships, and R&D.",
    url: "https://5zentech.com/engineering-innovation",
  },
};

const audiencePathways = [
  {
    title: "Students",
    icon: GraduationCap,
    description:
      "Find structured guidance for Final Year Projects, Mini Projects, and domain-based technical internships.",
    links: [
      { label: "Explore College Projects", href: "/engineering-project-center" },
      { label: "View Internship Programs", href: "/internships" },
    ],
  },
  {
    title: "Faculty & HODs",
    icon: Users,
    description:
      "Organize department-specific hands-on workshops, technical training, and practical lab sessions for your students.",
    links: [
      { label: "Workshops & Training", href: "/workshops-training" },
      { label: "Request Workshop Proposal", href: "/contact?type=Workshop+Enquiry" },
    ],
  },
  {
    title: "College Management & R&D",
    icon: Building2,
    description:
      "Partner on institutional training programs, academic-industry collaboration, and prototype R&D initiatives.",
    links: [
      { label: "Research & Development Center", href: "/research-development-center" },
      { label: "Institutional Collaboration", href: "/contact?type=College+%2F+Institutional+Collaboration" },
    ],
  },
];

const divisionIcons = [GraduationCap, Wrench, Briefcase, FlaskConical];

const faqs = [
  {
    question: "How is Engineering & Innovation different from 5ZEN's Technology Solutions?",
    answer:
      "5ZEN Technologies operates two distinct verticals: Technology Solutions delivers software, AI, digital marketing, IoT, and cloud services for businesses, while Engineering & Innovation focuses on engineering college project support, technical workshops, internships, and R&D prototyping.",
  },
  {
    question: "What is the difference between Engineering College Project Support and the R&D Center?",
    answer:
      "Engineering College Project Support serves academic student requirements (Final Year Projects and Mini Projects) with guided learning and demonstration. The Research & Development Center serves deeper technical development, proof-of-concept builds, hardware-software integration, and product R&D for researchers, startups, and institutions.",
  },
  {
    question: "How can students choose between a Final Year Project and a Mini Project?",
    answer:
      "Final Year Projects involve deeper system architecture, multi-stage testing, and comprehensive documentation, whereas Mini Projects focus on compact, foundational prototypes. You can use our interactive Project Explorer and Project Finder to filter by your department and domain.",
  },
];

export default function EngineeringInnovationPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: "Engineering & Innovation" }]}
            className="mb-6"
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF6FF] text-[#1677FF] mb-4">
              5ZEN Technologies — Engineering &amp; Innovation
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight leading-tight mb-5">
              From Engineering Ideas to Real-World Innovation.
            </h1>
            <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-8">
              Explore engineering project support, practical workshops, internship
              programs, and research-driven development with 5ZEN Technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#divisions"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] shadow-md transition-all"
              >
                Explore Engineering Programs
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <Link
                href="/contact?type=Student+Project+Enquiry"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#071A3A] bg-white border border-[#DCE7F5] hover:border-[#1677FF] hover:text-[#1677FF] transition-all"
              >
                Discuss Your Requirement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Pathways */}
      <section className="py-14 sm:py-20 border-b border-[#EEF6FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-3">
              Choose Your Pathway
            </h2>
            <p className="text-[#52627A]">
              Dedicated journeys for engineering students, academic faculty, and
              institutional partners.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiencePathways.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <div
                  key={pathway.title}
                  className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5] flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#EEF6FF] text-[#1677FF] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#071A3A] mb-2">
                      {pathway.title}
                    </h3>
                    <p className="text-sm text-[#52627A] leading-relaxed mb-6">
                      {pathway.description}
                    </p>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[#DCE7F5]">
                    {pathway.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center justify-between text-sm font-semibold text-[#1677FF] hover:text-[#0D2854] transition-colors"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Primary Divisions */}
      <section id="divisions" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1677FF]">
              Four Primary Divisions
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#071A3A] mt-2 mb-3">
              Engineering &amp; Innovation Divisions
            </h2>
            <p className="text-[#52627A]">
              Structured around academic project learning, practical training,
              internships, and engineering R&amp;D.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {engineeringDivisions.map((div, idx) => {
              const Icon = divisionIcons[idx] || Cpu;
              return (
                <div
                  key={div.id}
                  className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DCE7F5] shadow-soft hover:border-[#1677FF]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#EEF6FF] text-[#1677FF] flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#1677FF] bg-[#EEF6FF] px-3 py-1 rounded-full">
                        Division {div.number}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#071A3A] mb-3">
                      {div.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#52627A] leading-relaxed mb-4">
                      {div.shortDesc}
                    </p>
                    <p className="text-xs font-semibold text-[#071A3A] mb-4">
                      Who it serves:{" "}
                      <span className="font-normal text-[#52627A]">
                        {div.whoItServes}
                      </span>
                    </p>
                    <ul className="space-y-2 mb-6">
                      {div.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2 text-sm text-[#52627A]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={div.href}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors w-full sm:w-auto"
                  >
                    {div.ctaLabel}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology & Domain Coverage */}
      <section className="py-14 sm:py-20 bg-[#F7FAFF] border-y border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-3">
              Engineering Domains Covered
            </h2>
            <p className="text-[#52627A]">
              Within Engineering College Project Support, students select their
              project category (Final Year or Mini Project) and explore these
              technical domains.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {engineeringDomains.map((domain) => (
              <div
                key={domain.slug}
                className="p-5 rounded-xl bg-white border border-[#DCE7F5]"
              >
                <h3 className="text-base font-bold text-[#071A3A] mb-2">
                  {domain.name}
                </h3>
                <p className="text-sm text-[#52627A] leading-relaxed">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs (AEO) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#1677FF] mb-2">
            <HelpCircle className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-8">
            Common Questions About Engineering &amp; Innovation
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#071A3A] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-[#52627A] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
