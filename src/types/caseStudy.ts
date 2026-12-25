export type CaseStudyFeature = {
  number: string;
  title: string;
  image: string;
  imageType?: "web" | "mobile";
  description: string;
  userValue: string;
  implementation: string;
};

export type LayerComparison = {
  title: string;
  text: string;
  type: "web" | "mobile";
  frame: { width: number; height: number };
  drawn: { src: string; alt: string };
  built: { src: string; alt: string };
  captions: Record<"compare" | "drawn" | "specified" | "built", string>;
  outlines: [x: number, y: number, width: number, height: number][];
  measures: { axis: "x" | "y"; x: number; y: number; length: number }[];
  changes: {
    title: string;
    text: string;
    area: [left: number, top: number, width: number, height: number];
  }[];
};

export type CaseStudyLayers = {
  introduction: string;
  comparisons: LayerComparison[];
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

  story?: { label: string; text: string }[];

  strategy: {
    introduction?: string;
    designPrinciples?: string[];
    technicalConsiderations: string[];
  };

  layers?: CaseStudyLayers;

  features: CaseStudyFeature[];

  results: {
    outcomes: string[];
    takeaways: string[];
  };
};