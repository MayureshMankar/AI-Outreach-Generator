export enum Tone {
  PROFESSIONAL = 'Polite & Professional',
  FRIENDLY = 'Confident & Friendly',
  BOLD = 'Creative & Bold',
}

export enum Field {
  WEB_DEVELOPMENT = 'Web Development',
  AI_ML = 'AI/ML Engineering',
  UI_UX = 'UI/UX Design',
  DIGITAL_MARKETING = 'Digital Marketing',
  PRODUCT_MANAGEMENT = 'Product Management',
  OTHER = 'Other',
}

export type MessageType = 'linkedin' | 'email' | 'socialMedia';

export interface FormData {
  name: string;
  field: Field;
  experienceSummary: string;
  links: string;
  tone: Tone;
  companyNames: string;
  recruiterName: string;
  role: string;
  autoResearch: boolean;
  
  // Field-specific details
  techStack?: string;
  projectLink?: string;
  aiSkills?: string;
  researchLink?: string;
  designTools?: string;
  designPortfolio?: string;
  marketingSpecialization?: string;
  campaignExample?: string;
  pmSkills?: string;
  admiredProduct?: string;
  otherField?: string; // For 'Other' option
}

export interface GeneratedEmail {
  subject: string;
  body: string;
}

export interface Source {
    title: string;
    uri: string;
}

export interface GeneratedMessages {
  companyName: string;
  linkedin: string;
  email: GeneratedEmail;
  socialMedia: string;
  source?: Source;
}

export type OutreachResult = GeneratedMessages;