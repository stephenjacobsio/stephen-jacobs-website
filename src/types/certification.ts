export interface Certification {
  id?: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  credentialId?: string;
  featured?: boolean;
}
