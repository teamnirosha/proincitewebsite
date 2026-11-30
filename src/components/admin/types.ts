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

export type AdminView = "overview" | "enquiries" | "blogs";
