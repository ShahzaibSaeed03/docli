export interface TemplateSection {
  title: string;
  description: string;
}

export interface AddTemplatePayload {
  name: string;
  description: string;
  type: 'public' | 'private';
  specialty: string;
  sections: TemplateSection[];
}

export interface UpdateTemplatePayload {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private';
  specialty: string;
  sections: TemplateSection[];
}

export interface TemplateItem {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  sections: TemplateSection[];
  type: 'public' | 'private';
  specialty: string;
  prompt: string;
}

export interface TemplateListResponse {
  status: boolean;
  message: string;
  data: TemplateItem[];
}