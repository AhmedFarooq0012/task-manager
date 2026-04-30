import Link from "next/link";

export default function TaskCard({ task, onUpdate, onDelete, onEdit }: any) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 mb-4 hover:shadow-md transition-all">
      {/* Clickable Area for Details */}
      <Link href={`/tasks/${task._id}`} className="block cursor-pointer">
        <h4 className="font-bold text-slate-800 text-lg mb-1 hover:text-indigo-600 transition">
          {task.taskName}
        </h4>
        <p className="text-sm text-slate-500 mb-4 leading-relaxed line-clamp-2">
          {task.description}
        </p>
      </Link>
      
      <div className="flex gap-2 mt-4 pt-3 border-t border-slate-50">
        {/* ... (Keep all your existing button logic here) ... */}
        {task.status === "todo" && (
          <>
            <button onClick={() => onUpdate(task._id, "inprogress")} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition">Start</button>
            <button onClick={() => onEdit(task)} className="bg-slate-100 text-slate-600 px-3 py-2 rounded-lg text-xs font-bold hover:bg-slate-200 transition">Edit</button>
          </>
        )}
        {task.status === "inprogress" && (
          <button onClick={() => onUpdate(task._id, "complete")} className="flex-1 bg-emerald-500 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-emerald-600 transition">Complete</button>
        )}
        {task.status === "complete" && (
          <button onClick={() => onDelete(task._id)} className="flex-1 bg-rose-50 text-rose-600 px-3 py-2 rounded-lg text-xs font-bold hover:bg-rose-600 hover:text-white transition">Delete</button>
        )}
      </div>
    </div>
  );
}
