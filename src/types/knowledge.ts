export type KnowledgeBase = {
  personalInfo: {
    name: string;
    noticePeriod: string;
    location: string;
    openTo: string[];
    yearsOfExperience: string;
    visa: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    huggingface: string;
  };
  experience: {
    title: string;
    company: string;
    employer: string;
    clientContext: string;
    period: string;
    achievements: string[];
  }[];
  projects: {
    name: string;
    description: string;
    tech: string[];
    links?: { label: string; url: string }[];
    status?: string;
  }[];
  skills: Record<string, string[]>;
  faqs: {
    question: string;
    answer: string;
    keywords?: string[];
  }[];
};
