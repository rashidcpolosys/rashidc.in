export type Region = "UAE" | "GCC" | "India" | "USA" | "Personal";

export type Project = {
  slug: string;
  title: string;
  region: Region;
  tags: string[];
  inProgress?: boolean;
};