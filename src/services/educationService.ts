import { education as localData } from "@/data/education";
import type { Education } from "@/types";

/**
 * Returns all education entries.
 */
export const getEducation = async (): Promise<Education[]> => {
  return [...localData];
};