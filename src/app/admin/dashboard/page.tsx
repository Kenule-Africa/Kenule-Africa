import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from "@backend/lib/session";
import { parseWaitlistId } from "@backend/validations/waitlist";
import AdminDashboard from "../AdminDashboard";
import s from "../admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage({ searchParams }: { searchParams: Promise<{ list?: string | string[] }> }) {
  const cookieStore = await cookies();
  if (!verifyAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)) redirect("/admin");
  const { list } = await searchParams;
  const initialList = parseWaitlistId(Array.isArray(list) ? list[0] : list) ?? "tomorrow";
  return <main className={s.dashboardPage}><AdminDashboard initialList={initialList} /></main>;
}
