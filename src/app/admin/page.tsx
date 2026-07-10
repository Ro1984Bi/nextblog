import DashboardStats from "@/components/admin/DashboardStats";
import RecentPost from "@/components/admin/RecentPost";

export default function DashboardPage() {
  return (
    <main className=" md:ml-64 p-4 sm:p-6 min-h-screen">
      {/* header */}
      <div className=" mb-6 sm:mb-8">
        <h2 className=" text-xl sm:text-2xl font-bold text-text">Dashboard</h2>
        <p className=" text-sm text-gray-400 mt-2">
          Welcome back. Here&apos;s what&apos;s happening with your blog.
        </p>
      </div>

      {/* stats */}
   <DashboardStats />

      {/* posts */}
      <RecentPost />

    </main>
  );
}
