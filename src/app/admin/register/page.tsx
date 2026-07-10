"use client";

import Logo from "@/components/navbar/Logo";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

interface FormState {
  name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleRegister = async (e: React.SubmitEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await fetch("/api/authors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }
      toast.success("Author registered successfully", {
        style: {
          borderRadius: "10px",
          background: "#333",
          color: "#fff",
        },
      });
      router.replace("/admin/authors");
    } catch (error) {
      console.log(error);
      toast.error("Failed to register author", {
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
            Add New Author
          </h3>
        </div>

        <form className=" mt-6 space-y-4" onSubmit={handleRegister}>
          <div>
            <label htmlFor="name" className=" block text-sm text-gray-400 mb-2">
              Name
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Author Name"
              className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className=" block text-sm text-gray-400 mb-2"
            >
              Email
            </label>

            <input
              type="text"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="youremail@example.com"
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
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="********"
              className=" w-full px-3 py-2 bg-surface border border-border mt-2 p-3 rounded-lg outline-none text-sm text-text placeholder-gray-500 focus:border-primary"
            />
          </div>

          <button
            className=" bg-primary w-full text-center text-white py-2.5 rounded-lg text-md font-medium  transition cursor-pointer hover:opacity-90"
            disabled={loading}
            type="submit"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </main>
  );
}
