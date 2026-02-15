
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PRDData {
  overview: string;
  targetUsers: string;
  problemStatement: string;
  goals: string[];
  keyFeatures: string[];
  userStories: string[];
  scopeIn: string[];
  scopeOut: string[];
}
