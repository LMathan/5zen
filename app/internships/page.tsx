import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Internship Programs | Practical Engineering Internships",
  description:
    "Domain-based technical internship programs with mentorship, project-based learning, and practical development experience at 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/internships",
  },
};

const internshipDomains = [
  "Software & Full-Stack Web Development",
  "Artificial Intelligence & Machine Learning",
  "Embedded Systems & IoT Development",
  "Cloud & DevOps Engineering",
];

const processSteps = [
  {
    step: "01",
    title: "Application Submission",
    desc: "Submit your academic background, preferred technical domain, and areas of interest.",
  },
  {
    step: "02",
    title: "Screening & Interaction",
    desc: "A brief technical interaction to understand your foundational knowledge and learning goals.",
  },
  {
    step: "03",
    title: "Project-Based Onboarding",
    desc: "Join a structured domain track with mentorship, code/hardware reviews, and milestone tracking.",
  },
];

const faqs = [
  {
    question: "What happens during a technical internship at 5ZEN Technologies?",
    answer:
      "Interns work on structured, domain-based engineering tasks with mentorship, regular technical reviews, and practical exposure to development workflows.",
  },
  {
    question: "Who is eligible to apply?",
    answer:
      "Engineering students (UG/PG) from CSE, IT, ECE, EEE, AI/DS, and related technical disciplines who want hands-on development experience.",
  },
];

export default function InternshipsPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-14 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Internship Programs" },
            ]}
            className="mb-6"
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF6FF] text-[#1677FF] mb-4">
              <Briefcase className="w-4 h-4" />
              <span>Division 03 — Internship Programs</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
              Engineering Internship Programs
            </h1>
            <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-8">
              Domain-based technical internships focused on practical development
              experience, project-based learning, and direct engineering mentorship.
            </p>
            <Link
              href="/contact?type=Internship+Application"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
            >
              Apply for Internship
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-4">
              Available Internship Domains
            </h2>
            <p className="text-sm sm:text-base text-[#52627A] mb-6">
              Our internship tracks emphasize real engineering practices—version
              control, structured debugging, and clear technical documentation.
            </p>
            <ul className="space-y-3">
              {internshipDomains.map((domain) => (
                <li
                  key={domain}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#F7FAFF] border border-[#DCE7F5] text-sm font-semibold text-[#071A3A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0" />
                  <span>{domain}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-4">
              Application &amp; Selection Process
            </h2>
            <div className="space-y-4">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-white border border-[#DCE7F5] shadow-soft flex gap-4"
                >
                  <span className="text-sm font-extrabold text-[#1677FF] bg-[#EEF6FF] px-3 py-1 rounded-lg h-fit">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#071A3A] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#52627A]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7FAFF] border-t border-[#DCE7F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#071A3A] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 rounded-2xl bg-white border border-[#DCE7F5]"
              >
                <h3 className="font-bold text-[#071A3A] mb-2">{faq.question}</h3>
                <p className="text-sm text-[#52627A]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
