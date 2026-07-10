"use client";
import { Post, usePosts } from "@/hooks/usePost";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { MdAddBox } from "react-icons/md";

export default function PostsPage() {
  const { posts, loading, setPosts } = usePosts();
  const [deleting, setDeleting] = useState(false);
  const supabase = createClient();

  const handleDeletePost = async (post: Post) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this post? This action cannot be undone.",
    );

    if (!confirmDelete) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user?.id !== post.author_id) {
      toast.error("You are not authorized to delete this post");
      return;
    }

    setDeleting(true);

    try {
      // delete the image from supabase's storage
      const previousImagePath = post.cover_image.split("/cover_images/")[1];

      if (previousImagePath) {
        await supabase.storage.from("cover_images").remove([previousImagePath]);
      }
      // delete the post from the database
      const { error } = await supabase.from("posts").delete().eq("id", post.id);

      if (error) {
        throw new Error(error.message);
      }
      toast.success("Post deleted successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      setPosts((prevPosts) => prevPosts.filter((p) => p.id !== post.id));
    } catch (error) {
      console.log(error);
    } finally {
      setDeleting(false);
    }
  };
  return (
    <main className=" md:ml-64 p-6 min-h-screen">
      <div className=" mb-6 flex items-center justify-between">
        <div className="">
          <h2 className=" text-2xl font-semibold text-text">Posts</h2>
          <p className=" text-sm text-gray-400 mt-2">
            Manage all your blog posts
          </p>
        </div>

        <Link
          href="/admin/create-post"
          className=" bg-primary text-white px-4 py-2  rounded-lg text-sm  hover:opacity-90 cursor-pointer transition flex items-center gap-2"
        >
          <MdAddBox size={20} />
          Add Post
        </Link>
      </div>

      {/* table */}
      <div className=" bg-card border border-border rounded-xl">
        <div className=" overflow-x-scroll no-scrollbar">
          <table className=" min-w-150 w-full text-sm">
            <thead className=" bg-surface text-gray-400">
              <tr className="">
                <th className=" px-4 text-left py-3">Title</th>
                <th className=" px-4 text-left py-3">Category</th>
                <th className=" px-4 text-left py-3">Image</th>
                <th className=" px-4 text-left py-3">Status</th>
                <th className=" px-4 text-left py-3">Action</th>
              </tr>
            </thead>

            <tbody className="">
              {loading ? (
                <tr className="">
                  <td className=" py-10 text-center text-gray-400" colSpan={3}>
                    Loading posts...
                  </td>
                </tr>
              ) : posts.length === 0 ? (
                <tr className="">
                  <td className=" py-10 text-center text-gray-400" colSpan={3}>
                    No post found!
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr
                    className=" border-t border-border hover:bg-surface transition"
                    key={post.id}
                  >
                    <td className=" px-4 py-6 text-text whitespace-nowrap">
                      {post.title}
                    </td>
                    <td className=" px-4 py-6 text-text whitespace-nowrap">
                      {post.category}
                    </td>
                    <td className=" px-4 py-6">
                      <Image
                        src={post.cover_image}
                        alt="cover img"
                        width={56}
                        height={56}
                        className=" w-14 h-14 rounded-lg object-cover border border-border min-w-14"
                      />
                    </td>
                    <td className=" px-4 py-6 text-text whitespace-nowrap">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${post.status === "Published" ? "bg-green-500/10 text-green-500" : " bg-orange-500/10 text-orange-500"}`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className=" px-4 py-6 text-text whitespace-nowrap">
                      <div className=" flex items-center justify-end gap-3 whitespace-nowrap">
                        <Link
                          href={`/admin/posts/${post.id}`}
                          className=" text-primary hover:underline text-sm"
                        >
                          Edit
                        </Link>
                        <button
                          className=" text-red-500 hover:text-red-400 text-sm cursor-pointer"
                          onClick={() => handleDeletePost(post)}
                          disabled={deleting}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
