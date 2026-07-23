"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function RegisterForm() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const supabase = createClient();

const { error } = await supabase.auth.signUp({
  email,
  password,
});

    if (error) {
      alert(error.message);
      return;
    }

    alert("Account created! Check your email to verify your account.");
router.push("/login");
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
      <h1 className="mb-2 text-3xl font-bold">
        Create Account
      </h1>

      <p className="mb-8 text-gray-600">
        Join Peers AI Executive Assistant
      </p>

      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border p-3"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-black p-3 text-white"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}