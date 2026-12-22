import { certifications as localData } from "@/data/certifications";

import {Certification} from "@/types/certification";

/**
 * Returns all certifications.
 */
export const getCertifications = async (): Promise<Certification[]> => {
    return [...localData];
};

/**
 * Returns a certification by its ID.
 */
export const getCertificationById = async (id: string): Promise<Certification | undefined> => {
    const certifications = [...localData];
    return certifications.find(certification => certification.id === id);
};

/**
 * Returns featured certifications with an optional limit.
 */
export const getFeaturedCertifications = async (limit?: number): Promise<Certification[]> => {
    const certifications = [...localData];
    const featured = certifications.filter(certification => certification.featured);
    return limit ? featured.slice(0, limit) : featured;
};