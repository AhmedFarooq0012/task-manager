"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import Footer from "../components/Footer";
// Use relative paths to be safe


export default function Dashboard() {
  // FIX 2: Define the type as any[]
  const [tasks, setTasks] = useState<any[]>([]);
  const [user, setUser] = useState({ username: "", email: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (!token) {
      router.push("/login");
      return;
    }
    if (storedUser) setUser(JSON.parse(storedUser));
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("/api/tasks", { 
      headers: { Authorization: `Bearer ${token}` } 
    });
    const data = await res.json();
    if (Array.isArray(data)) setTasks(data);
  };

  // FIX 3: Keep these functions inside the page
  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const method = editingTaskId ? "PATCH" : "POST";
    const body = editingTaskId 
      ? { taskId: editingTaskId, taskName, description } 
      : { taskName, description, status: "todo" };

    const res = await fetch("/api/tasks", {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      setIsModalOpen(false);
      setEditingTaskId(null);
      setTaskName("");
      setDescription("");
      fetchTasks();
    }
  };

  const handleUpdateStatus = async (taskId: string, newStatus: string) => {
    const token = localStorage.getItem("token");
    await fetch("/api/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ taskId, status: newStatus }),
    });
    fetchTasks();
  };

  const handleDelete = async (taskId: string) => {
    if (!confirm("Delete this task?")) return;
    const token = localStorage.getItem("token");
    await fetch(`/api/tasks?taskId=${taskId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const onLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar user={user} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Navbar onLogout={onLogout} />
        
        <section className="p-10 overflow-y-auto">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black text-slate-900">Workspace</h2>
            <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg">
              + Create Task
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["todo", "inprogress", "complete"].map((colStatus) => (
              <div key={colStatus} className="bg-slate-200/40 p-6 rounded-3xl min-h-[600px] border border-slate-200/50">
                <h3 className="text-xs font-black uppercase mb-6 text-slate-500 tracking-widest">
                  {colStatus === "inprogress" ? "In Progress" : colStatus}
                </h3>
                {tasks.filter((t: any) => t.status === colStatus).map((t: any) => (
                  <TaskCard
                    key={t._id} 
                    task={t} 
                    onUpdate={handleUpdateStatus} 
                    onDelete={handleDelete} 
                    onEdit={(task: any) => {
                      setEditingTaskId(task._id);
                      setTaskName(task.taskName);
                      setDescription(task.description);
                      setIsModalOpen(true);
                    }} 
                  />
                ))}
              </div>
            ))}
          </div>
        </section>
        {/* --- ADD FOOTER HERE --- */}
        <Footer />
      </main>

      {/* --- RE-ADD THE MODAL JSX HERE (from the previous step) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{editingTaskId ? "Edit Task" : "New Task"}</h2>
            <form onSubmit={handleSaveTask} className="space-y-5">
              <input type="text" value={taskName} onChange={(e) => setTaskName(e.target.value)} className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Task Name" required />
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Description" rows={4} />
              <div className="flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 border rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
      
    </div>
  );
}
