"use client";

import { Post } from "@/hooks/usePost";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import PostCardSkeletons from "./PostCardSkeletons";

export default function BlogSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);

  const supabase = createClient();

  // fetch published posts
  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("status", "Published")
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        console.log(error);
      } else {
        setPosts(data || []);
      }

      setLoading(false);
    };
    fetchPosts();
  }, [supabase]);

  const tabs = useMemo(() => {
    const categories = posts.map((post) => post.category);

    return ["All", ...new Set(categories)];
  }, [posts]);

  const filteredPosts =
    activeTab === "All"
      ? posts
      : posts.filter((post) => post.category === activeTab);

  return (
    <div className=" max-w-6xl mx-auto mt-16 pb-20">
      {/* tabs */}
      <div className=" flex gap-2 flex-wrap justify-center mb-10">
        {tabs.map((tab) => (
          <button
            className={` px-4 py-2 rounded-full text-sm transition border cursor-pointer ${activeTab === tab ? " bg-primary text-white border-primary" : " text-gray-400 border-border hover:text-white"}`}
            key={tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading && <PostCardSkeletons />}

      {!loading && filteredPosts.length === 0 && (
        <div className=" text-center text-gray-400">No post found!</div>
      )}

      <div className=" grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <Link
            href={`/post/${post.slug}`}
            key={post.id}
            className=" bg-card border border-border rounded-xl overflow-hidden cursor-pointer transition hover:border-primary"
          >
            <div className=" h-44 relative overflow-hidden">
              <Image
                src={post.cover_image}
                alt={post.title}
                fill
                className=" object-cover hover:scale-105 transition duration-300"
                sizes="(max-width: 768px) 100vw,
                       (max-width: 1200px) 50vw,
                        33vw"
                loading="eager"
              />
            </div>
            <div className="p-5">
              <span className=" text-xs text-primary font-medium">
                {post.category}
              </span>
              <h3 className=" text-text font-semibold mt-2 text-lg">
                {post.title}
              </h3>
              <p className=" text-sm text-gray-400 mt-2">
                {post.mins_read} min read
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
