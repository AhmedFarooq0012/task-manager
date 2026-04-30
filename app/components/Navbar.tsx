// export default function Navbar({ onLogout }: { onLogout: () => void }) {
//   return (
//     <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 shrink-0">
//       <h1 className="text-xl font-black text-slate-800 uppercase tracking-widest">Task Management</h1>
//       <button 
//         onClick={onLogout} 
//         className="bg-rose-50 text-rose-600 px-6 py-2 rounded-full text-xs font-black hover:bg-rose-600 hover:text-white transition uppercase border border-rose-100"
//       >
//         Logout
//       </button>
//     </header>
//   );
// }
export default function Navbar({ onLogout }: { onLogout: () => void }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-10 shrink-0 sticky top-0 z-40">
      <div className="flex items-center gap-8 flex-1">
        <h1 className="text-xl font-black text-slate-800 uppercase tracking-widest hidden md:block">
          Workspace
        </h1>
        {/* Search Bar
        <div className="max-w-md w-full relative hidden sm:block">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </span>
          <input className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 sm:text-sm transition" placeholder="Search tasks..." type="search" />
        </div> */}
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-indigo-600 transition">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        </button>
        <button 
          onClick={onLogout} 
          className="bg-rose-50 text-rose-600 px-6 py-2 rounded-full text-xs font-black hover:bg-rose-600 hover:text-white transition uppercase border border-rose-100"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
