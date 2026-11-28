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
  status: EnquiryStatus;
  created_at: string;
}

export type AdminView = "overview" | "enquiries" | "blogs";
