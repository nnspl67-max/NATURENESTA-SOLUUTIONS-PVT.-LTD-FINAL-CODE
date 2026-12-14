export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  subItems: string[];
  imageUrl: string;
  imageAlt?: string;
  keyHighlights: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
  typicalProjects: string[];
  tag: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Structural Fabrication' | 'Tanks & Vessels' | 'Industrial Piping' | 'PEB Solutions' | 'Mechanical Erection' | 'Maintenance';
  locationTag: string;
  scope: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  highlights: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface SafetyQualityItem {
  title: string;
  description: string;
  iconName: string;
}

export interface QuoteRequestForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceCategory: string;
  industry: string;
  projectLocation: string;
  timeline: string;
  message: string;
}
