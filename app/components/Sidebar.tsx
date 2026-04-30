import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Sidebar({ user }: { user: any }) {
  const pathname = usePathname(); // This tells us which page we are on

  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col p-8 hidden lg:flex">
      <div className="mb-10 flex flex-col items-center">
        <div className="h-20 w-20 bg-indigo-500 rounded-full flex items-center justify-center text-3xl font-bold mb-4 shadow-lg shadow-indigo-500/20">
          {user.username?.charAt(0).toUpperCase()}
        </div>
        <h3 className="font-bold text-xl">{user.username}</h3>
        <p className="text-xs text-slate-400 mt-1">{user.email}</p>
      </div>

      <nav className="space-y-2 flex-1">
        <Link href="/dashboard">
          <button className={`w-full text-left px-4 py-3 rounded-xl font-bold transition ${pathname === '/dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-white/5'}`}>
            Dashboard
          </button>
        </Link>
        
        <Link href="/settings">
          <button className={`w-full text-left px-4 py-3 rounded-xl font-bold transition ${pathname === '/settings' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-white/5'}`}>
            Settings
          </button>
        </Link>
      </nav>
    </aside>
  );
}
