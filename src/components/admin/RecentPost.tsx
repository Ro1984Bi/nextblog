"use client";

import { usePosts } from "@/hooks/usePost";
import Link from "next/link";
import { ImSpinner9 } from "react-icons/im";

export default function RecentPost() {
  const { posts, loading } = usePosts();
  return (
    <div className=" bg-card border border-border rounded-xl p-4 sm:p-5">
      <div className=" flex items-center justify-between mb-4">
        <h2 className=" text-base sm:text-lg font-semibold text-text">
          Recent Posts
        </h2>
        <Link
          href="/admin/posts"
          className=" text-sm font-semibold text-primary hover:underline"
        >
          View all
        </Link>
      </div>

      <div className=" space-y-4">
        {loading ? (
          <div className="flex items-center justify-center h-full mt-5">
            <ImSpinner9 className="animate-spin text-gray-400" size={25} />
          </div>
        ) : posts.length === 0 ? (
          <p className=" text-sm text-gray-400">No posts found</p>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className=" py-4 sm:py-6 flex items-center justify-between"
            >
              <div className="">
                <p className=" text-sm text-text font-medium">{post.title}</p>
                <p className=" text-xs text-gray-400">
                  {post.category} | {post.mins_read} min read
                </p>
              </div>
              <span
                className={`text-xs ${post.status === "Published" ? "text-green-500" : "text-gray-500"}`}
              >
                {post.status === "Published" ? "Published" : "Draft"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
