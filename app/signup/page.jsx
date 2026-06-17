"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://banka-api-2eq3.onrender.com/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed. Try again.");
        setLoading(false);
        return;
      }

      // Signup worked — send them to login
      router.push("/login");
    } catch (err) {
      setError("Could not reach the server. Make sure the backend is running.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1117]">
      <div className="w-full max-w-md bg-[#1a1d27] rounded-2xl p-8 shadow-lg">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#494D5F] tracking-tight">BANKA</h1>
          <p className="text-gray-400 text-sm mt-1">Create your account</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3">
            {error}
          </div>
        )}

        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="block text-gray-400 text-sm mb-1">First name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="John"
              className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#494D5F] transition-colors"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-400 text-sm mb-1">Last name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Doe"
              className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#494D5F] transition-colors"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-gray-400 text-sm mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#494D5F] transition-colors"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-400 text-sm mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-[#0f1117] border border-gray-700 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#494D5F] transition-colors"
          />
        </div>

        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full bg-[#494D5F] hover:bg-[#3a3d4e] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#494D5F] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
