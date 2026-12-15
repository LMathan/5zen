"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  engineeringProjects,
  engineeringDomains,
  type ProjectCategory,
  type EngineeringDomain,
  type EngineeringDepartment,
} from "@/data/engineering";
import { trackEvent } from "@/lib/analytics";

export default function ProjectFinder() {
  const [department, setDepartment] = useState<EngineeringDepartment>("CSE / IT");
  const [category, setCategory] = useState<ProjectCategory>("Final Year Projects");
  const [domain, setDomain] = useState<EngineeringDomain>("IoT & Embedded Systems");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [applicationArea, setApplicationArea] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const matchedProjects = engineeringProjects.filter((p) => {
    const score =
      (p.category === category ? 2 : 0) +
      (p.domain === domain ? 2 : 0) +
      (p.departments.includes(department) ? 1 : 0) +
      (p.difficulty === difficulty ? 1 : 0);
    return score >= 3;
  });

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasSearched) {
      trackEvent("project_finder_start", { department, category, domain });
    }
    setHasSearched(true);
    trackEvent("project_finder_complete", {
      department,
      category,
      domain,
      matches: matchedProjects.length,
    });
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]">
      <div className="flex items-center gap-2 text-[#1677FF] mb-2">
        <Compass className="w-5 h-5" />
        <span className="text-xs font-bold uppercase tracking-wider">
          Rule-Based Project Matching Tool
        </span>
      </div>
      <h2 className="text-2xl font-bold text-[#071A3A] mb-2">
        Project Finder
      </h2>
      <p className="text-sm text-[#52627A] mb-6">
        Select your department, project category, and preferred technology domain
        to view matching project architectures, or request direct human guidance.
      </p>

      <form onSubmit={handleFind} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value as EngineeringDepartment)}
            className="w-full px-3 py-2.5 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            <option value="CSE / IT">CSE / IT</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="Biomedical">Biomedical</option>
            <option value="Mechanical / Mechatronics">Mechanical / Mechatronics</option>
            <option value="AI & Data Science">AI &amp; Data Science</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Project Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className="w-full px-3 py-2.5 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            <option value="Final Year Projects">Final Year Projects</option>
            <option value="Mini Projects">Mini Projects</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Interested Technology
          </label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value as EngineeringDomain)}
            className="w-full px-3 py-2.5 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            {engineeringDomains.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Complexity
          </label>
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value as "Beginner" | "Intermediate" | "Advanced")
            }
            className="w-full px-3 py-2.5 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Preferred Application Area or Notes (Optional)
          </label>
          <input
            type="text"
            value={applicationArea}
            onChange={(e) => setApplicationArea(e.target.value)}
            placeholder="e.g., Smart agriculture, healthcare monitoring, campus automation..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
          >
            Find Matching Projects
          </button>
        </div>
      </form>

      {hasSearched && (
        <div className="pt-6 border-t border-[#DCE7F5] space-y-4">
          <h3 className="text-base font-bold text-[#071A3A]">
            Suggested Matches ({matchedProjects.length})
          </h3>
          {matchedProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matchedProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-xl bg-white border border-[#DCE7F5] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1677FF] mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {project.category} • {project.domain}
                      </span>
                    </div>
                    <h4 className="font-bold text-[#071A3A] mb-1">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#52627A] mb-3">
                      {project.shortExplanation}
                    </p>
                  </div>
                  <Link
                    href={`/engineering-project-center/projects/${project.slug}`}
                    className="inline-flex items-center text-xs font-semibold text-[#1677FF] hover:text-[#0D2854]"
                  >
                    View Project Details
                    <ArrowRight className="ml-1 w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#52627A]">
              No exact pre-listed match for that combination—our engineering mentors
              can help scope a custom project for your requirements.
            </p>
          )}
          <div className="pt-2">
            <Link
              href="/contact?type=Student+Project+Enquiry"
              className="inline-flex items-center text-sm font-semibold text-[#1677FF] hover:text-[#0D2854]"
            >
              Request Human Guidance for Your Project Idea
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
