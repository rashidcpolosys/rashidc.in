export type Region = "UAE" | "GCC" | "India" | "USA" | "Personal";

export type CaseStudy = {
  summary: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type Project = {
  slug: string;
  title: string;
  region: Region;
  tags: string[];
  inProgress?: boolean;
  url?: string;
  caseStudy?: CaseStudy;
};
