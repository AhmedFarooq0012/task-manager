export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-6 px-10 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500 font-medium">
          © {new Date().getFullYear()} TaskManagement App. All rights reserved.
          
        </p>
        <div className="flex gap-6 text-sm font-bold text-slate-400">
          <a href="#" className="hover:text-indigo-600 transition">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-600 transition">Terms of Service</a>
          <a href="#" className="hover:text-indigo-600 transition">Support</a>
        </div>
      </div>
    </footer>
  );
}
