"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


export default function SettingsPage() {
  const [user, setUser] = useState({ username: "", email: "" });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (!token) return router.push("/login");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const onLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Navbar onLogout={onLogout} />
        
        {/* NEW SECTION FOR SETTINGS */}
        <section className="p-10 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Account Settings</h2>
            <p className="text-slate-500 mb-10">Update your profile information</p>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Username</label>
                <input type="text" value={user.username} readOnly className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-500" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input type="email" value={user.email} readOnly className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-500" />
              </div>
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                Update Profile
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
