"use client";

import Logo from "@/components/navbar/Logo";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

interface FormState {
  email: string;
  password: string;
}

export default function LoginComponent() {
  const router = useRouter();
  const supabase = createClient();
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!form.email || !form.password) {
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
      const { error } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (error) {
        toast.error(error.message);
        return;
      }
      toast.success("Logged in successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      router.replace("/admin");
    } catch (error) {
      console.log(error);
      toast.error("Failed to login", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className=" min-h-screen flex items-center justify-center px-4">
      <div className=" w-full max-w-md bg-card border border-border rounded-xl p-6">
        <div className=" flex flex-col items-center gap-3">
          <Logo />
          <h3 className=" text-xl font-semibold text-text text-center">
            Login to NextBlog
          </h3>
        </div>

        <form className=" mt-6 space-y-4" onSubmit={handleLogin}>
          <div>
            <label
              htmlFor="email"
              className=" block text-sm text-gray-400 mb-2"
            >
              Email
            </label>

            <input
              type="text"
              placeholder="youremail@example.com"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className=" block text-sm text-gray-400 mb-2"
            >
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
            />
          </div>

          <button
            className=" bg-primary w-full text-center text-white py-2.5 rounded-lg text-md font-medium  transition cursor-pointer hover:opacity-90"
            disabled={loading}
            type="submit"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}
