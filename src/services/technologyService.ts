import { technologies as localData } from "@/data/technologies";
import type { Technology } from "@/types";

/**
 * Returns all technologies.
 */
export const getTechnologies = async (): Promise<Technology[]> => {
  return [...localData];
};