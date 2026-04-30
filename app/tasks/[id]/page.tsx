"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

import Link from "next/link";
import Sidebar from "@/app/components/Sidebar";
import Navbar from "@/app/components/Navbar";

export default function TaskDetailsPage() {
  const { id } = useParams();
  const [task, setTask] = useState<any>(null);
  const [user, setUser] = useState({ username: "", email: "" });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (!token) return router.push("/login");
    if (storedUser) setUser(JSON.parse(storedUser));
    
    fetchTaskDetails(token);
  }, [id]);

  const fetchTaskDetails = async (token: string) => {
    // We fetch ALL tasks and filter for the ID locally, 
    // or you can create a specific GET /api/tasks/[id] if you prefer
    const res = await fetch("/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    const foundTask = data.find((t: any) => t._id === id);
    setTask(foundTask);
  };

  const onLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (!task) return <div className="p-10">Loading task details...</div>;

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Navbar onLogout={onLogout} />
        
        <section className="p-10 overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            <Link href="/dashboard" className="text-indigo-600 text-sm font-bold mb-6 inline-block hover:underline">
              ← Back to Dashboard
            </Link>

            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-200">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                  {task.taskName}
                </h2>
                <span className={`px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
                  task.status === 'complete' ? 'bg-emerald-100 text-emerald-600' : 
                  task.status === 'inprogress' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  {task.status}
                </span>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-3">Description</h3>
                  <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap">
                    {task.description || "No description provided for this task."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest mb-1">Created Date</h3>
                    <p className="text-slate-800 font-bold">
                      {new Date(task.createdAt).toLocaleDateString(undefined, { dateStyle: 'full' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
