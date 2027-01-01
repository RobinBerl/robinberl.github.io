import projectsJson from "./projects.json";

export interface ProjectDataItem {
  title: string;
  timeframe?: string;
  githubUrl?: string;
  githubRepos?: { title?: string; url: string }[];
  projectUrl?: string;
  techStack?: string[];
  imageSrc?: string;
  imageAlt?: string;
  thumbnailSrc?: string;
  description: string;
  homepageSummary?: string;
  isFeatured?: boolean;
}

export const allProjectsData: ProjectDataItem[] = projectsJson.projects;
