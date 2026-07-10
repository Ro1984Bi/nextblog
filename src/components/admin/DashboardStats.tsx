"use client";

import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import { ImSpinner9 } from "react-icons/im";

interface Stats {
  posts: number;
  authors: number;
}

export default function DashboardStats() {
  const supabase = createClient();
  const [stats, setStats] = useState<Stats>({
    posts: 0,
    authors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // count posts
        const { count: postCount, error: postError } = await supabase
          .from("posts")
          .select("id", {
            count: "exact",
            head: true,
          });

        // count users
        const response = await fetch("/api/authors");

        const data = await response.json();

        if (postError) {
          console.log(postError);
          return;
        }

        if (!response.ok) {
          console.log(data.error);
          return;
        }

        setStats({
          posts: postCount || 0,
          authors: data?.length || 0,
        });
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [supabase]);
  return (
    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 sm:mb-10">
      <div className=" bg-card border border-border rounded-xl p-4">
        <h3 className=" text-lg font-semibold text-text">Posts</h3>
        <p className=" text-sm text-gray-400 mt-2">
          {loading ? <ImSpinner9 className=" animate-spin" /> : stats.posts}
        </p>
      </div>

      <div className=" bg-card border border-border rounded-xl p-4">
        <h3 className=" text-lg font-semibold text-text">Authors</h3>
        <p className=" text-sm text-gray-400 mt-2">
          {loading ? <ImSpinner9 className=" animate-spin" /> : stats.authors}
        </p>
      </div>
    </div>
  );
}
