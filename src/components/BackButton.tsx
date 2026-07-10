"use client";

import { useRouter } from "next/navigation";
import { IoMdArrowBack } from "react-icons/io";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 cursor-pointer transition"
      onClick={() => router.back()}
    >
      <IoMdArrowBack size={15} />
      <span>Back</span>
    </button>
  );
}