export type EnquiryStatus = "new" | "reviewed" | "archived";

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string | null;
  country: string;
  interests: string[];
  timeline: string | null;
  message: string;
  consent: boolean;
  /** Site path the form was sent from; null for older rows or before migration 0008. */
  source_page: string | null;
  status: EnquiryStatus;
  created_at: string;
}

export interface UpdateRecord {
  id: string;
  slug: string;
  title: string;
  issuer: string;
  category: string;
  category_label?: string;
  published_date: string;
  effective_deadline: string | null;
  affected_entities: string[];
  summary: string;
  key_changes: string[];
  action_required: string[];
  official_source_url: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type AdminView = "overview" | "updates" | "blogs" | "enquiries";
