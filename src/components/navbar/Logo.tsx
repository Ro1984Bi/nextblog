import Link from "next/link";
import { FaBlog } from "react-icons/fa6";

export default function Logo() {
  return (
    <Link href="/" className=" flex items-center gap-2">
      <div className=" p-2 rounded-xl bg-primary text-white">
        <FaBlog size={20} />
      </div>
      <span className=" text-lg font-semibold text-white/90">NextBlog</span>
    </Link>
  );
}
