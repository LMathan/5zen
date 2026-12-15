import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench, CheckCircle2, Users, BookOpen } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Workshops & Training | Technical Engineering Workshops for Colleges",
  description:
    "Hands-on engineering workshops, department-specific technical training, and institutional collaboration programs by 5ZEN Technologies.",
  alternates: {
    canonical: "https://5zentech.com/workshops-training",
  },
};

const workshopDomains = [
  "IoT & Embedded Systems",
  "Artificial Intelligence & Machine Learning",
  "Full-Stack Web & Mobile Development",
  "Cloud Computing & DevOps Fundamentals",
  "Robotics & Sensor Integration",
  "Hardware-Software Prototyping",
];

const workshopFormats = [
  {
    title: "Department-Specific Workshops",
    desc: "Tailored hands-on sessions aligned with CSE, IT, ECE, EEE, and Biomedical curricula.",
  },
  {
    title: "Hands-On Lab Bootcamps",
    desc: "Practical, build-along sessions where students work directly with microcontrollers, APIs, or ML pipelines.",
  },
  {
    title: "Faculty & Institutional Collaboration",
    desc: "Co-designed technical training programs for colleges, HODs, and academic departments.",
  },
];

const faqs = [
  {
    question: "How can a college or department organize a technical workshop with 5ZEN?",
    answer:
      "Faculty, HODs, or student coordinators can submit a Workshop Enquiry specifying the target department, preferred technical domain, and delivery format (on-campus or online).",
  },
  {
    question: "Are workshops theory-based or hands-on?",
    answer:
      "Our workshops prioritize practical, hands-on implementation—walking participants through real system architecture, code, or hardware interfacing.",
  },
];

export default function WorkshopsTrainingPage() {
  return (
    <div className="bg-white">
      <section className="pt-10 pb-14 bg-gradient-to-b from-[#F7FAFF] to-white border-b border-[#DCE7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Engineering & Innovation", href: "/engineering-innovation" },
              { label: "Workshops & Training" },
            ]}
            className="mb-6"
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#EEF6FF] text-[#1677FF] mb-4">
              <Wrench className="w-4 h-4" />
              <span>Division 02 — Workshops &amp; Training</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071A3A] tracking-tight mb-4">
              Technical Workshops &amp; Hands-On Training
            </h1>
            <p className="text-base sm:text-lg text-[#52627A] leading-relaxed mb-8">
              Practical engineering workshops, department-specific technical
              training, and skill development programs designed for engineering
              students, faculty, and academic institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact?type=Workshop+Enquiry"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
              >
                Request a Workshop
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/contact?type=College+%2F+Institutional+Collaboration"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-[#071A3A] bg-white border border-[#DCE7F5] hover:border-[#1677FF] transition-colors"
              >
                Institutional Collaboration
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 text-[#1677FF] mb-2">
              <BookOpen className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Technical Domains
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-4">
              Emerging Technology Training Areas
            </h2>
            <p className="text-sm sm:text-base text-[#52627A] mb-6">
              Each workshop is structured around practical engineering workflows,
              helping students bridge classroom theory with real-world implementation.
            </p>
            <ul className="space-y-3">
              {workshopDomains.map((domain) => (
                <li
                  key={domain}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7FAFF] border border-[#DCE7F5] text-sm font-semibold text-[#071A3A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1677FF] shrink-0" />
                  <span>{domain}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 text-[#1677FF] mb-2">
              <Users className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Delivery Formats
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071A3A] mb-4">
              Workshop Formats for Colleges
            </h2>
            <div className="space-y-4">
              {workshopFormats.map((fmt) => (
                <div
                  key={fmt.title}
                  className="p-5 rounded-2xl bg-white border border-[#DCE7F5] shadow-soft"
                >
                  <h3 className="font-bold text-[#071A3A] mb-1">{fmt.title}</h3>
                  <p className="text-sm text-[#52627A] leading-relaxed">
                    {fmt.desc}
                  </p>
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
