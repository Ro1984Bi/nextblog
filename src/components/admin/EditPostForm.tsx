"use client";
import { Post } from "@/hooks/usePost";
import Image from "next/image";
import { useRef, useState } from "react";
import TiptapEditor from "@/components/editor/TiptapEditor";
import toast from "react-hot-toast";
import { createClient } from "@/utils/supabase/client";
import slugify from "slugify";
import { useRouter } from "next/navigation";
import { FormState } from "@/app/admin/create-post/page";

interface EditPostFormProps {
  post: Post;
}

const categories = [
  {
    name: "Technology",
    slug: "technology",
  },
  {
    name: "Startups",
    slug: "startups",
  },
  {
    name: "Finance",
    slug: "finance",
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
  },
];

export default function EditPostForm({ post }: EditPostFormProps) {
  const [formState, setFormState] = useState<FormState>({
    title: post.title,
    category: post.category,
    content: post.content,
    status: post.status,
    image: null,
  });
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(
    post.cover_image || null,
  );
  const fileInputRef = useRef<null | HTMLInputElement>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (previewImage) {
      URL.revokeObjectURL(previewImage);
    }

    const url = URL.createObjectURL(file);

    setFormState((prev) => ({ ...prev, image: file }));
    setPreviewImage(url);
  };

  const removeImage = () => {
    if (previewImage) {
      URL.revokeObjectURL(previewImage);
    }

    setPreviewImage(null);
    setFormState((prev) => ({ ...prev, image: null }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!formState.content || !formState.category || !formState.title) {
      toast.error("All fields are required", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      return;
    }

    try {
      setLoading(true);

      let imageUrl = post.cover_image;

      if (formState.image) {
        // delete old image
        if (post.cover_image) {
          const previousImagePath = post.cover_image.split("/cover_images/")[1];

          if (previousImagePath) {
            await supabase.storage
              .from("cover_images")
              .remove([previousImagePath]);
          }
        }
        // upload new image
        const fileExtension = formState.image.name.split(".").pop();

        const imagePath = `${Date.now()}.${fileExtension}`;

        const { error: uploadError } = await supabase.storage
          .from("cover_images")
          .upload(imagePath, formState.image);

        if (uploadError) {
          throw new Error(uploadError.message);
        }

        // generate public url
        const {
          data: { publicUrl },
        } = supabase.storage.from("cover_images").getPublicUrl(imagePath);

        imageUrl = publicUrl;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Unauthorized");
      }

      // create slug
      const slug = slugify(formState.title, {
        lower: true,
        strict: true,
        trim: true,
      });

      // calculate reading time
      const plainText = formState.content.replace(/<[^>]+>/g, "");

      const wordCount = plainText.trim().split(/\s+/).length;

      const minsRead = Math.max(1, Math.ceil(wordCount / 200));

      // update post
      const { error } = await supabase
        .from("posts")
        .update({
          title: formState.title,
          slug,
          category: formState.category,
          content: formState.content,
          status: formState.status,
          cover_image: imageUrl,
          mins_read: minsRead,
        })
        .eq("id", post.id);

      if (error) {
        toast.error(error.message as string);
        return;
      }
      toast.success("Post updated successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      router.replace("/admin/posts");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <form
      className=" bg-card border border-border rounded-xl p-5 space-y-6 max-w-3xl"
      onSubmit={handleSubmit}
    >
      {/* title */}
      <div>
        <label htmlFor="title" className=" block text-sm text-gray-400 mb-2">
          Title
        </label>

        <input
          type="text"
          placeholder="Title"
          value={formState.title}
          onChange={(e) => handleChange("title", e.target.value)}
          className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
        />
      </div>

      {/* category */}
      <div>
        <label htmlFor="category" className=" block text-sm text-gray-400 mb-2">
          Category
        </label>

        <select
          value={formState.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
        >
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* status */}
      <div>
        <label htmlFor="status" className=" block text-sm text-gray-400 mb-2">
          Status
        </label>

        <select
          value={formState.status}
          onChange={(e) => handleChange("status", e.target.value)}
          className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
        >
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>
      </div>

      {/* image */}
      <div>
        <label htmlFor="image" className=" block text-sm text-gray-400 mb-2">
          Image
        </label>

        <input
          type="file"
          className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
          ref={fileInputRef}
          onChange={handleImageChange}
        />

        {previewImage && (
          <div className=" mt-3">
            <div className=" h-64 w-full relative">
              <Image
                src={previewImage}
                alt="image"
                fill
                className="object-cover rounded-lg border border-border"
                sizes="(max-width: 768px) 100vw,
                             (max-width: 1200px) 50vw,
                              33vw"
              />
            </div>

            <button
              className=" text-xs text-red-500 mt-2"
              type="button"
              onClick={removeImage}
            >
              Remove Image
            </button>
          </div>
        )}
      </div>
      {/* content */}

      <div>
        <label htmlFor="content" className="block text-sm text-gray-400 mb-2">
          Content
        </label>

        <TiptapEditor
          value={formState.content}
          onChange={(value) => handleChange("content", value)}
        />
      </div>
      <div className=" flex items-center justify-end">
        <button
          type="submit"
          className=" px-6 py-2 bg-primary text-white rounded-lg cursor-pointer hover:opacity-90 transition"
          disabled={loading}
        >
          {loading ? "Editing..." : "Edit"}
        </button>
      </div>
    </form>
  );
}
