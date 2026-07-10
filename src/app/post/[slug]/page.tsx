import BackButton from "@/components/BackButton";
import ContainerLayout from "@/layout/ContainerLayout";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ImSpinner9 } from "react-icons/im";

interface Props {
  params: Promise<{ slug: string }>;
}

async function PostContent({ slug }: { slug: string }) {
  const cookieStore = await cookies();

  const supabase = createClient(cookieStore);

  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (error || !post) {
    notFound();
  }
  return (
    <main className=" max-w-2xl mx-auto">
      <BackButton />
      <span className=" text-sm text-primary font-medium ml-4">
        {post.category}
      </span>
      <h1 className=" mt-3 text-3xl md:text-4xl font-bold text-text leading-tight">
        {post.title}
      </h1>
      <div className=" mt-3 text-sm text-gray-400 flex gap-3">
        <span>
          {new Date(post.created_at).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <span>•</span>
        <span>{post.read_time} min read</span>
      </div>

      {/* author */}
      <div className=" flex items-center gap-3 mt-6">
        <div className=" w-8 h-8 rounded-full relative overflow-hidden">
          <Image
            src={"/images/avatar.png"}
            alt="avatar"
            fill
            sizes="(max-width: 768px) 100vw,
       (max-width: 1200px) 50vw,
       33vw"
          />
        </div>
        <span className=" text-sm text-gray-400">By {post.author_name}</span>
      </div>
      <div className=" mt-8 rounded-xl overflow-hidden w-full h-60 sm:h-96 relative">
        <Image
          src={post.cover_image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw,
       (max-width: 1200px) 50vw,
       33vw"
          className=" object-cover"
          loading="eager"
        />
      </div>

      {/* content */}
      <article
        className=" mt-10 text-gray-300 space-y-6 leading-relaxed tracking-wide post-content"
        dangerouslySetInnerHTML={{ __html: post.content || "" }}
      />
    </main>
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  return (
    <ContainerLayout>
      <Suspense
        fallback={
          <ImSpinner9
            className="animate-spin text-gray-400 mx-auto"
            size={250}
          />
        }
      >
        <PostContent slug={slug} />
      </Suspense>
    </ContainerLayout>
  );
}
