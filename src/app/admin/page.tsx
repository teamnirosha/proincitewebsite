import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { AdminDashboard, type EnquiryRecord } from "@/components/admin/AdminDashboard";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { getAdminSession } from "@/lib/admin-auth";
import { BLOG_COLUMNS, type BlogRecord } from "@/lib/blogs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Admin Workspace",
  description: "Private Proincite Consulting workspace for managing enquiries and Insights posts. Not part of the public site.",
  path: "/admin",
  noindex: true,
});

function LoginScreen() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="surface-night grain on-ink hidden flex-col justify-between p-10 text-paper lg:flex">
        <div className="flex items-center gap-3">
          <Logo tone="paper" />
          <span className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[0.625rem] tracking-[0.14em] text-signal-on-ink">
            ADMIN
          </span>
        </div>
        <p className="max-w-sm font-display text-[1.75rem] leading-snug font-light">
          Enquiries and Insights, <em className="text-signal-on-ink">managed in one place.</em>
        </p>
        <p className="text-xs text-mist-2">Restricted to authorized Proincite administrators.</p>
      </div>
      <div className="flex items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <span className="inline-flex rounded-xl bg-night px-4 py-3">
              <Logo tone="paper" />
            </span>
          </div>
          <h1 className="font-display text-title text-ink">
            Sign in to <em>the admin workspace</em>
          </h1>
          <p className="mt-2 text-sm text-ink-3">Manage enquiries and create, edit or publish Insights posts.</p>
          <div className="mt-8">
            <AdminLoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}

async function AdminGate() {
  const session = await getAdminSession();
  if (!session) return <LoginScreen />;

  const [enquiriesRes, blogsRes] = await Promise.all([
    session.client
      .from("enquiries")
      .select("id, name, email, organization, role, country, interests, timeline, message, status, created_at")
      .order("created_at", { ascending: false }),
    session.client.from("blogs").select(BLOG_COLUMNS).order("updated_at", { ascending: false }),
  ]);

  const loadErrors = [enquiriesRes.error && "enquiries", blogsRes.error && "blogs"].filter(Boolean) as string[];

  return (
    <AdminDashboard
      adminEmail={session.user.email ?? "Admin"}
      initialEnquiries={(enquiriesRes.data ?? []) as EnquiryRecord[]}
      initialBlogs={(blogsRes.data ?? []) as BlogRecord[]}
      loadErrors={loadErrors}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center bg-paper text-sm text-ink-3">Loading admin workspace…</div>}>
      <AdminGate />
    </Suspense>
  );
}
