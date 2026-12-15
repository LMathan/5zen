"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Code2,
  Bot,
  Megaphone,
  Cpu,
  Cloud,
  GraduationCap,
  Wrench,
  Briefcase,
  FlaskConical,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const techSolutionsLinks = [
  {
    name: "Software Development",
    href: "/services#software-development",
    desc: "Custom software, web, mobile & SaaS platforms",
    icon: Code2,
  },
  {
    name: "Artificial Intelligence & Machine Learning",
    href: "/services#ai-machine-learning",
    desc: "AI apps, ML solutions, computer vision & automation",
    icon: Bot,
  },
  {
    name: "Digital Marketing & Branding",
    href: "/services#digital-marketing-branding",
    desc: "SEO, social media, brand strategy & growth",
    icon: Megaphone,
  },
  {
    name: "Embedded Systems & IoT Solutions",
    href: "/services#embedded-iot-solutions",
    desc: "Firmware, IoT products & hardware-software integration",
    icon: Cpu,
  },
  {
    name: "Cloud Computing & IT Infrastructure",
    href: "/services#cloud-it-infrastructure",
    desc: "Cloud architecture, DevOps, CI/CD & hosting",
    icon: Cloud,
  },
];

const engineeringLinks = [
  {
    name: "Engineering College Project Support",
    href: "/engineering-project-center",
    desc: "Academic project guidance & development",
    icon: GraduationCap,
    subLinks: [
      {
        name: "Final Year Projects",
        href: "/engineering-project-center/final-year-projects",
      },
      {
        name: "Mini Projects",
        href: "/engineering-project-center/mini-projects",
      },
    ],
  },
  {
    name: "Workshops & Training",
    href: "/workshops-training",
    desc: "Hands-on technical workshops for colleges & students",
    icon: Wrench,
  },
  {
    name: "Internship Programs",
    href: "/internships",
    desc: "Practical domain-based engineering internships",
    icon: Briefcase,
  },
  {
    name: "Research & Development Center",
    href: "/research-development-center",
    desc: "Prototyping, PoC & product R&D collaboration",
    icon: FlaskConical,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"tech" | "eng" | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<"tech" | "eng" | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isTechActive =
    pathname.startsWith("/services") ||
    pathname.startsWith("/work") ||
    pathname.startsWith("/products") ||
    pathname.startsWith("/process");

  const isEngActive =
    pathname.startsWith("/engineering-innovation") ||
    pathname.startsWith("/engineering-project-center") ||
    pathname.startsWith("/workshops-training") ||
    pathname.startsWith("/internships") ||
    pathname.startsWith("/research-development-center");

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 w-full z-[100] bg-white transition-all duration-300 ${
        scrolled
          ? "border-b border-[#DCE7F5] shadow-sm pb-3"
          : "border-b border-[#EEF6FF] pb-3.5"
      }`}
      style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top, 0px))" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 group shrink-0"
            onClick={() => {
              setOpenDropdown(null);
              setMobileMenuOpen(false);
            }}
          >
            <div className="relative h-9 sm:h-10 w-36 sm:w-40 flex items-center">
              <Image
                src="/logo.png"
                alt="5Zen Technologies Logo"
                fill
                sizes="(max-width: 640px) 144px, 160px"
                priority
                className="object-contain object-left transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center space-x-1"
          >
            <Link
              href="/"
              onClick={() => trackEvent("navigation_click", { label: "Home" })}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === "/"
                  ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                  : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
              }`}
            >
              Home
            </Link>

            {/* Technology Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("tech")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "tech"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === "tech" ? null : "tech")
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isTechActive
                    ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                    : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
                }`}
              >
                <span>Technology Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "tech" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "tech" && (
                <div className="absolute left-0 top-full pt-2 w-[420px] z-50">
                  <div className="bg-white rounded-2xl border border-[#DCE7F5] shadow-xl p-4 space-y-1">
                    <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#EEF6FF] mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1677FF]">
                        IT & Digital Solutions
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-semibold text-[#071A3A] hover:text-[#1677FF]"
                      >
                        View All →
                      </Link>
                    </div>
                    {techSolutionsLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => {
                            setOpenDropdown(null);
                            trackEvent("navigation_click", { label: item.name });
                          }}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F7FAFF] transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#EEF6FF] text-[#1677FF] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#1677FF] group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#071A3A] group-hover:text-[#1677FF]">
                              {item.name}
                            </div>
                            <div className="text-xs text-[#52627A]">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                    <div className="pt-2 mt-2 border-t border-[#EEF6FF] flex items-center justify-between px-3 text-xs font-semibold text-[#52627A]">
                      <Link
                        href="/work"
                        onClick={() => setOpenDropdown(null)}
                        className="hover:text-[#1677FF]"
                      >
                        Portfolio & Case Studies
                      </Link>
                      <Link
                        href="/products"
                        onClick={() => setOpenDropdown(null)}
                        className="hover:text-[#1677FF]"
                      >
                        Products (ExpenseMate, MAVIO)
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Engineering & Innovation Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("eng")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "eng"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === "eng" ? null : "eng")
                }
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isEngActive
                    ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                    : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
                }`}
              >
                <span>Engineering &amp; Innovation</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "eng" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "eng" && (
                <div className="absolute left-0 top-full pt-2 w-[420px] z-50">
                  <div className="bg-white rounded-2xl border border-[#DCE7F5] shadow-xl p-4 space-y-1">
                    <div className="px-3 py-1.5 flex items-center justify-between border-b border-[#EEF6FF] mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1677FF]">
                        Engineering &amp; R&amp;D Vertical
                      </span>
                      <Link
                        href="/engineering-innovation"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-semibold text-[#071A3A] hover:text-[#1677FF]"
                      >
                        Overview →
                      </Link>
                    </div>
                    {engineeringLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.href} className="rounded-xl hover:bg-[#F7FAFF] p-2.5 transition-colors">
                          <Link
                            href={item.href}
                            onClick={() => {
                              setOpenDropdown(null);
                              trackEvent("navigation_click", { label: item.name });
                            }}
                            className="flex items-start gap-3 group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-[#EEF6FF] text-[#1677FF] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#1677FF] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#071A3A] group-hover:text-[#1677FF]">
                                {item.name}
                              </div>
                              <div className="text-xs text-[#52627A]">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                          {item.subLinks && (
                            <div className="mt-2 ml-11 flex items-center gap-2">
                              {item.subLinks.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => {
                                    setOpenDropdown(null);
                                    trackEvent("navigation_click", { label: sub.name });
                                  }}
                                  className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#DCE7F5] text-[#071A3A] hover:border-[#1677FF] hover:text-[#1677FF] transition-colors"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => trackEvent("navigation_click", { label: "About" })}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === "/about"
                  ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                  : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
              }`}
            >
              About
            </Link>

            <Link
              href="/insights"
              onClick={() => trackEvent("navigation_click", { label: "Insights" })}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname.startsWith("/insights")
                  ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                  : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
              }`}
            >
              Insights
            </Link>

            <Link
              href="/contact"
              onClick={() => trackEvent("navigation_click", { label: "Contact" })}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === "/contact"
                  ? "text-[#1677FF] bg-[#EEF6FF] font-semibold"
                  : "text-[#071A3A] hover:text-[#1677FF] hover:bg-[#F7FAFF]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center space-x-4 shrink-0">
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("contact_cta_click", { location: "navbar" })
              }
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#1677FF] hover:bg-[#0D2854] shadow-md hover:shadow-lg transition-all duration-200 group"
            >
              Start a Project
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#071A3A] bg-[#F7FAFF] border border-[#DCE7F5] hover:bg-[#EEF6FF] hover:text-[#1677FF] active:scale-95 transition-all"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#1677FF]" />
              ) : (
                <Menu className="w-6 h-6 text-[#071A3A]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#DCE7F5] px-4 pt-3 pb-6 space-y-2 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname === "/"
                ? "text-[#1677FF] bg-[#EEF6FF]"
                : "text-[#071A3A] hover:bg-[#F7FAFF]"
            }`}
          >
            Home
          </Link>

          {/* Mobile Technology Solutions */}
          <div className="rounded-xl border border-[#EEF6FF] overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setMobileExpanded(mobileExpanded === "tech" ? null : "tech")
              }
              aria-expanded={mobileExpanded === "tech"}
              className="w-full flex items-center justify-between px-4 py-3 text-base font-semibold text-[#071A3A] bg-[#F7FAFF]"
            >
              <span>Technology Solutions</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileExpanded === "tech" ? "rotate-180 text-[#1677FF]" : ""
                }`}
              />
            </button>
            {mobileExpanded === "tech" && (
              <div className="px-3 py-2 space-y-1 bg-white">
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#1677FF]"
                >
                  All Technology Solutions →
                </Link>
                {techSolutionsLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm font-medium text-[#071A3A] hover:bg-[#F7FAFF]"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/work"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#52627A] hover:bg-[#F7FAFF]"
                >
                  Portfolio &amp; Case Studies
                </Link>
                <Link
                  href="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#52627A] hover:bg-[#F7FAFF]"
                >
                  Products (ExpenseMate, MAVIO)
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Engineering & Innovation */}
          <div className="rounded-xl border border-[#EEF6FF] overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setMobileExpanded(mobileExpanded === "eng" ? null : "eng")
              }
              aria-expanded={mobileExpanded === "eng"}
              className="w-full flex items-center justify-between px-4 py-3 text-base font-semibold text-[#071A3A] bg-[#F7FAFF]"
            >
              <span>Engineering &amp; Innovation</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform ${
                  mobileExpanded === "eng" ? "rotate-180 text-[#1677FF]" : ""
                }`}
              />
            </button>
            {mobileExpanded === "eng" && (
              <div className="px-3 py-2 space-y-1 bg-white">
                <Link
                  href="/engineering-innovation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#1677FF]"
                >
                  Engineering &amp; Innovation Overview →
                </Link>
                {engineeringLinks.map((item) => (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm font-medium text-[#071A3A] hover:bg-[#F7FAFF]"
                    >
                      {item.name}
                    </Link>
                    {item.subLinks && (
                      <div className="pl-4 space-y-1">
                        {item.subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-1.5 rounded-lg text-xs font-semibold text-[#52627A] hover:text-[#1677FF]"
                          >
                            • {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname === "/about"
                ? "text-[#1677FF] bg-[#EEF6FF]"
                : "text-[#071A3A] hover:bg-[#F7FAFF]"
            }`}
          >
            About
          </Link>

          <Link
            href="/insights"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname.startsWith("/insights")
                ? "text-[#1677FF] bg-[#EEF6FF]"
                : "text-[#071A3A] hover:bg-[#F7FAFF]"
            }`}
          >
            Insights
          </Link>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname === "/contact"
                ? "text-[#1677FF] bg-[#EEF6FF]"
                : "text-[#071A3A] hover:bg-[#F7FAFF]"
            }`}
          >
            Contact
          </Link>

          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full px-5 py-3.5 rounded-xl text-base font-semibold text-white bg-[#1677FF] hover:bg-[#0D2854] shadow-md"
            >
              Start a Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
