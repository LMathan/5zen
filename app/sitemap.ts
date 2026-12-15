import { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";
import { articlesData } from "@/data/insights";
import { engineeringProjects } from "@/data/engineering";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://5zentech.com";

  const projectUrls = projectsData.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleUrls = articlesData.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: article.date ? new Date(article.date) : undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const staticPages = [
    {
      url: baseUrl,
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/process`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/insights`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  const engineeringProjectUrls = engineeringProjects.map((project) => ({
    url: `${baseUrl}/engineering-project-center/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const engineeringStaticPages = [
    {
      url: `${baseUrl}/engineering-innovation`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/engineering-project-center`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/engineering-project-center/final-year-projects`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/engineering-project-center/mini-projects`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/workshops-training`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/internships`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/research-development-center`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  return [
    ...staticPages,
    ...engineeringStaticPages,
    ...projectUrls,
    ...engineeringProjectUrls,
    ...articleUrls,
  ];
}
