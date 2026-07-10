import BlogSection from "@/components/home/BlogSection";
import SearchInput from "@/components/home/SearchInput";
import ContainerLayout from "@/layout/ContainerLayout";

export default function Home() {
  return (
    <ContainerLayout>
      <div className=" space-y-10 relative">
        <div className=" absolute top-0 left-1/2 -translate-x-1/2 w-125 h-125 rounded-full bg-primary/20 blur-[120px] -z-10"/>
        <h1 className=" text-3xl lg:text-5xl xl:text-6xl tracking-wide leading-tight text-center">
          <span className=" font-bold">Welcome to NextBlog</span>
          <br />
          Where Ideas Turn Into Opportunities
        </h1>
        <p className=" text-gray-400 max-w-2xl mx-auto text-center">
          NextBlog is a blog platform that allows users to share their thoughts
          and ideas with the world.
        </p>
        <SearchInput />
        <BlogSection />
      </div>
    </ContainerLayout>
  );
}
