export type NavLink = {
  href: `#${string}`;
  label: string;
};

export type ProjectImage = {
  src: string;
  type: "web" | "mobile";
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  githubUrl?: string;
  repoNote?: string;
  images: ProjectImage[];
  startImage?: number;
  description: string;
  role: string;
  outcome: string;
  awards?: string[];
};

export type BlueprintMark = [x: number, y: number, width: number, height: number];

export type ScreenPanel = [
  ...mark: BlueprintMark,
  from: "left" | "right" | "top" | "bottom",
];

export type ExploredProject = {
  name: string;
  kind: "independent" | "demo";
  description: string;
  stack: string[];
  preview: string;
  previewAlt: string;
  url: string;
  tone: string;
  blueprint: BlueprintMark[];
  panels: ScreenPanel[];
};

export type Service = {
  n: string;
  icon: "design" | "code" | "ai" | "boxes";
  title: string;
  text: string;
  chips: string[];
};

export type Video = {
  id: string;
  title: string;
  format: "landscape" | "short";
};

export type Experience = {
  index: string;
  company: string;
  role: string;
  date: string;
  text: string;
  reel?: {
    label: string;
    videos: Video[];
  };
};

export type Skill = {
  n: string;
  title: string;
  desc: string;
  chips: string[];
};

export type ContactLink = {
  number: string;
  label: string;
  name: string;
  href: string;
};

export * from "./caseStudy";