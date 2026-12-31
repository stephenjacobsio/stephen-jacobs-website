import { format, parseISO } from "date-fns";
import type { Project, Technology } from "@/types";
import {
  getProjects,
  getFeaturedProjects as fetchFeaturedProjects,
  getProjectById as fetchProjectById,
  filterProjectsByCategory as fetchFilterProjectsByCategory,
  filterProjectsByTech as fetchFilterProjectsByTech,
  getRelatedProjects as fetchRelatedProjects
} from "@/services/projectService";
import { getTechnologies as fetchTechnologies } from "@/services/technologyService";

/* --------------------------------------
   Project Utilities
---------------------------------------- */

/**
 * Retrieves featured projects.
 * @param limit - Optional limit on the number of projects.
 * @returns A filtered list of featured projects.
 */
export const getFeaturedProjects = async (limit?: number): Promise<Project[]> => {
  return fetchFeaturedProjects(limit);
};

/**
 * Filters projects by category.
 * @param category - The category to filter by. Use 'All' for no filtering.
 * @returns A list of projects matching the category.
 */
export const filterProjectsByCategory = async (
  category: string
): Promise<Project[]> => {
  return fetchFilterProjectsByCategory(category);
};

/**
 * Filters projects by a specific technology.
 * @param tech - The technology to filter by.
 * @returns A list of projects using the specified technology.
 */
export const filterProjectsByTech = async (
  tech: string
): Promise<Project[]> => {
  return fetchFilterProjectsByTech(tech);
};

/**
 * Finds related projects based on shared technologies.
 * @param currentProject - The project to compare against.
 * @param limit - Optional limit on the number of related projects.
 * @returns A list of related projects.
 */
export const getRelatedProjects = async (
  currentProject: Project,
  limit = 2
): Promise<Project[]> => {
  return fetchRelatedProjects(currentProject, limit);
};

/**
 * Finds a project by its ID.
 * @param id - The project ID to search for.
 * @returns The matching project, or undefined.
 */
export const getProjectById = async (id: string): Promise<Project | undefined> => {
  return fetchProjectById(id);
};

/* --------------------------------------
   Technology Utilities
---------------------------------------- */

/**
 * Retrieves the list of available technologies.
 * @returns A promise resolving to an array of technologies.
 */
export const getTechnologies = async (): Promise<Technology[]> => {
  return fetchTechnologies();
};

/* --------------------------------------
   Formatting Utilities
---------------------------------------- */

/**
 * Formats an ISO date string to "MMMM d, yyyy".
 * @param date - The date string to format.
 * @returns A formatted date string.
 */
export const formatDate = (date: string): string =>
  parseISO(date) ? format(parseISO(date), "MMMM d, yyyy") : date;

/**
 * Generates a slug from a title.
 * @param title - The input title.
 * @returns A URL-friendly slug.
 */
export const generateSlug = (title: string): string =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Calculates the estimated reading time for text content.
 * @param content - The text content.
 * @returns A string representing the estimated reading time.
 */
export const calculateReadTime = (content: string): string =>
  `${Math.ceil(content.trim().split(/\s+/).length / 200)} min read`;