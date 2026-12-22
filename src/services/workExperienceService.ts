import { workExperience as localData } from "@/data/work-experience";
import type { WorkExperience } from "@/types";

/**
 * Returns all work experience entries.
 */
export const getWorkExperience = async (): Promise<WorkExperience[]> => {
  return [...localData];
};