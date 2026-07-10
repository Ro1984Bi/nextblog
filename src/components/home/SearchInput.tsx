"use client";

import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ImSpinner9 } from "react-icons/im";

interface PostSearch {
  id: string;
  title: string;
  slug: string;
  category: string;
}

export default function SearchInput() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<PostSearch[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const searchPosts = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      try {
        setLoading(true);

        const { data, error } = await supabase
          .from("posts")
          .select("id, title, slug,category")
          .eq("status", "Published")
          .ilike("title", `%${query}%`)
          .limit(5);

        if (error) {
          console.log(error);
          return;
        }

        setResults(data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    // debounce
    const timeout = setTimeout(() => {
      searchPosts();
    }, 500);

    return () => clearTimeout(timeout);
  }, [query, supabase]);

  return (
    <div className=" max-w-xl mx-auto relative">
      <div className=" flex items-center border border-border rounded-xl overflow-hidden p-1">
        <input
          type="text"
          className=" w-full px-4 py-3 bg-transparent outline-none text-sm text-text placeholder-gray-500"
          placeholder="Search articles..."
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
        <button className=" bg-primary text-white px-5 py-2.5 flex items-center gap-2 rounded-lg text-sm font-medium  transition cursor-pointer hover:opacity-90">
          Search
        </button>
      </div>

      {query && (
        <div className=" absolute top-full mt-2 w-full bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50">
          {loading && (
            <p className=" px-4 py-4 text-sm text-gray-400">
              <ImSpinner9 className="animate-spin text-gray-400" size={25} />
              Loading...
            </p>
          )}

          {!loading && results.length === 0 && (
            <p className=" px-4 py-4 text-sm text-gray-400">No results found</p>
          )}

          {!loading &&
            results.map((post) => (
              <Link
                href={`/post/${post.slug}`}
                key={post.id}
                className=" block px-4 py-3 hover:bg-surface transition border-b border-border last:border-none"
                onClick={() => setQuery("")}
              >
                <p className=" text-sm text-text font-medium">
                  {post.title}

                </p>
                <p className=" text-xs text-gray-400 capitalize mt-1">
                  {post.category}
                </p>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
}
