"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, ArrowRight, RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  engineeringProjects,
  engineeringDomains,
  type ProjectCategory,
  type EngineeringDomain,
  type EngineeringDepartment,
} from "@/data/engineering";
import { trackEvent } from "@/lib/analytics";

interface ProjectExplorerProps {
  initialCategory?: ProjectCategory | "All";
}

const departments: ("All" | EngineeringDepartment)[] = [
  "All",
  "CSE / IT",
  "ECE",
  "EEE",
  "Biomedical",
  "Mechanical / Mechatronics",
  "AI & Data Science",
];

const difficulties = ["All", "Beginner", "Intermediate", "Advanced"] as const;

export default function ProjectExplorer({
  initialCategory = "All",
}: ProjectExplorerProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "All">(initialCategory);
  const [domain, setDomain] = useState<EngineeringDomain | "All">("All");
  const [department, setDepartment] = useState<EngineeringDepartment | "All">("All");
  const [difficulty, setDifficulty] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    return engineeringProjects.filter((project) => {
      const matchesSearch =
        search.trim() === "" ||
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.shortExplanation.toLowerCase().includes(search.toLowerCase()) ||
        project.technologies.some((t) =>
          t.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All" || project.category === category;
      const matchesDomain = domain === "All" || project.domain === domain;
      const matchesDepartment =
        department === "All" || project.departments.includes(department);
      const matchesDifficulty =
        difficulty === "All" || project.difficulty === difficulty;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDomain &&
        matchesDepartment &&
        matchesDifficulty
      );
    });
  }, [search, category, domain, department, difficulty]);

  const resetFilters = () => {
    setSearch("");
    setCategory(initialCategory);
    setDomain("All");
    setDepartment("All");
    setDifficulty("All");
  };

  return (
    <div className="space-y-6">
      {/* Search & Mobile Filter Toggle */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#52627A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project title, technology (e.g. ESP32, Python, Next.js)..."
            aria-label="Search engineering projects"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#DCE7F5] bg-white text-sm text-[#071A3A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1677FF]"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="sm:hidden inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#DCE7F5] bg-[#F7FAFF] text-sm font-semibold text-[#071A3A]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#1677FF]" />
          <span>{showMobileFilters ? "Hide Filters" : "Filter Projects"}</span>
        </button>
      </div>

      {/* Filters */}
      <div
        className={`${
          showMobileFilters ? "grid" : "hidden"
        } sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5]`}
      >
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Project Category
          </label>
          <select
            value={category}
            onChange={(e) => {
              const val = e.target.value as ProjectCategory | "All";
              setCategory(val);
              trackEvent("project_category_select", { category: val });
            }}
            className="w-full px-3 py-2.5 rounded-lg border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            <option value="All">All Categories</option>
            <option value="Final Year Projects">Final Year Projects</option>
            <option value="Mini Projects">Mini Projects</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Technology Domain
          </label>
          <select
            value={domain}
            onChange={(e) => {
              const val = e.target.value as EngineeringDomain | "All";
              setDomain(val);
              trackEvent("project_domain_select", { domain: val });
            }}
            className="w-full px-3 py-2.5 rounded-lg border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            <option value="All">All Domains</option>
            {engineeringDomains.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Department
          </label>
          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value as EngineeringDepartment | "All")
            }
            className="w-full px-3 py-2.5 rounded-lg border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === "All" ? "All Departments" : dept}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#52627A] mb-1.5">
            Difficulty
          </label>
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(
                e.target.value as "All" | "Beginner" | "Intermediate" | "Advanced"
              )
            }
            className="w-full px-3 py-2.5 rounded-lg border border-[#DCE7F5] bg-white text-sm text-[#071A3A]"
          >
            {difficulties.map((diff) => (
              <option key={diff} value={diff}>
                {diff === "All" ? "All Levels" : diff}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-[#52627A]">
        <span className="inline-flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-[#1677FF]" />
          Showing <strong className="text-[#071A3A]">{filteredProjects.length}</strong>{" "}
          {filteredProjects.length === 1 ? "project" : "projects"}
        </span>
        {(search ||
          category !== initialCategory ||
          domain !== "All" ||
          department !== "All" ||
          difficulty !== "All") && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1677FF] hover:text-[#0D2854]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Project Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#F7FAFF] border border-[#DCE7F5] text-center space-y-3">
          <p className="text-base font-bold text-[#071A3A]">
            No matching projects found for your current filters.
          </p>
          <p className="text-sm text-[#52627A] max-w-md mx-auto">
            Try resetting your filters or discuss your custom project idea with our
            engineering team.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-white border border-[#DCE7F5] text-[#071A3A] hover:border-[#1677FF]"
            >
              Reset Filters
            </button>
            <Link
              href="/contact?type=Student+Project+Enquiry"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#1677FF] text-white hover:bg-[#0D2854]"
            >
              Request Custom Guidance
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="p-6 rounded-2xl bg-white border border-[#DCE7F5] shadow-soft hover:border-[#1677FF]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#EEF6FF] text-[#1677FF]">
                    {project.category}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F7FAFF] border border-[#DCE7F5] text-[#52627A]">
                    {project.status}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#1677FF] mb-1">
                  {project.domain}
                </p>
                <h3 className="text-lg font-bold text-[#071A3A] mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-[#52627A] leading-relaxed mb-4">
                  {project.shortExplanation}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-0.5 rounded-md bg-[#F7FAFF] border border-[#DCE7F5] text-[#071A3A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={`/engineering-project-center/projects/${project.slug}`}
                onClick={() =>
                  trackEvent("project_detail_view", {
                    project_slug: project.slug,
                    category: project.category,
                  })
                }
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] transition-colors"
              >
                View Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
