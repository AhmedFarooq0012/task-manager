"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(form),
    });
    if (res.ok) {
      alert("Account created! Please login.");
      router.push("/login");
    } else {
      const data = await res.json();
      alert(data.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <form onSubmit={handleSignup} className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Create Account</h2>
        <input type="text" placeholder="Username" className="w-full p-3 mb-4 border rounded-lg outline-none text-slate-700" onChange={(e) => setForm({...form, username: e.target.value})} required />
        <input type="email" placeholder="Email" className="w-full p-3 mb-4 border rounded-lg outline-none text-slate-700" onChange={(e) => setForm({...form, email: e.target.value})} required />
        <input type="password" placeholder="Password" className="w-full p-3 mb-6 border rounded-lg outline-none text-slate-700" onChange={(e) => setForm({...form, password: e.target.value})} required />
        <button className="w-full bg-emerald-600 text-white p-3 rounded-lg font-semibold hover:bg-emerald-700 transition">Sign Up</button>
      </form>
    </div>
  );
}
