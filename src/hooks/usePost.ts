
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";

 const supabase = createClient()

export interface Post {
  id: string;
  title: string;
  slug: string;
  category: string;
  content: string;
  status: "Draft" | "Published";
  cover_image: string ;
  mins_read: number;
  author_id: string;
  author_name: string;
  created_at: string;
}

export const usePosts = (limit?: number) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
 

  useEffect(() => {
    const fetchPosts = async () => {
      let query = supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (limit) {
        query = query.limit(limit);
      }

      const { data, error } = await query;

      

      if (error) {
        console.log(error);
      } else {
        setPosts(data || []);
      }
      setLoading(false);
    };
    fetchPosts();
  }, [limit]);

  return {
    posts,
    loading,
    setPosts,
  };
};
