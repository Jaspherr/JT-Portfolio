export type CaseStudyFeature = {
  number: string;
  title: string;
  image: string;
  imageType?: "web" | "mobile";
  description: string;
  userValue: string;
  implementation: string;
};

export type CaseStudyLayers = {
  introduction: string;
  frame: { width: number; height: number };
  drawn: { src: string; alt: string };
  built: { src: string; alt: string };
  captions: Record<"compare" | "drawn" | "specified" | "built", string>;
  outlines: [x: number, y: number, width: number, height: number][];
  measures: { axis: "x" | "y"; x: number; y: number; length: number }[];
  changes: {
    title: string;
    text: string;
    marker: [left: number, top: number];
  }[];
};

export type CaseStudy = {
  slug: string;
  projectName: string;
  role: string;
  platform: string;
  projectType: string;
  year: string;
  duration: string;
  context: string;
  team: string;
  audience: string;
  stack: string;

  githubUrl?: string;
  repoNote?: string;

  heroImage: string;
  heroImageType?: "web" | "mobile";

  tags: string[];
  impact: string;
  contributions: string[];

  challenge: {
    heading: string;
    description: string[];
  };

  strategy: {
    introduction: string;
    designPrinciples: string[];
    technicalConsiderations: string[];
  };

  layers?: CaseStudyLayers;

  features: CaseStudyFeature[];

  results: {
    outcomes: string[];
    takeaways: string[];
  };
};