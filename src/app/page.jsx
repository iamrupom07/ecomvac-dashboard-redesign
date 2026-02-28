import { LayoutDashboard, Bell, Search } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50/50 p-4 md:p-8">
      <Link href="/dashboard">Dashboard</Link>
    </main>
  );
}
