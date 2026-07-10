"use client";
import { FiMenu, FiUsers, FiX } from "react-icons/fi";
import { TbLayoutDashboard } from "react-icons/tb";
import { MdOutlinePostAdd } from "react-icons/md";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "../navbar/Logo";
import Link from "next/link";
import { BiLogOut } from "react-icons/bi";
import { createClient } from "@/utils/supabase/client";

const links = [
  { name: "Dashboard", href: "/admin", icon: TbLayoutDashboard },
  { name: "Authors", href: "/admin/authors", icon: FiUsers },
  { name: "Posts", href: "/admin/posts", icon: MdOutlinePostAdd },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(error);
      return;
    }
    router.replace("/login");
  };
  return (
    <>
      {/* top bar (only visible on mobile) */}
      <div className=" md:hidden flex items-center justify-between p-4 border-b border-border bg-background">
        <Logo />

        <button className="" onClick={() => setIsOpen(true)}>
          <FiMenu size={25} className=" text-text z-10" />
        </button>
      </div>

      {/* overlay */}
      {isOpen && (
        <div
          className=" fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* sidebar */}
      <aside
        className={` fixed top-0 left-0 h-screen w-64 bg-card border-r border-border p-5 flex flex-col z-50 transition-transform transform duration-300 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className=" flex items-center justify-between mb-8">
          <Logo />

          <button className=" md:hidden" onClick={() => setIsOpen(false)}>
            <FiX size={22} className=" text-text" />
          </button>
        </div>

        <nav className=" flex flex-col gap-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <Link
                href={link.href}
                key={link.name}
                onClick={() => setIsOpen(false)}
                className={` flex items-center gap-3 py-6 px-4 rounded-lg text-lg transition ${isActive ? " bg-primary text-white" : " text-gray-400 hover:bg-surface hover:text-white"}`}
              >
                <Icon size={20} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className=" mt-auto pt-6 border-t border-border">
          <button
            className=" w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-400 hover:text-white transition cursor-pointer"
            onClick={handleLogout}
          >
            <BiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
