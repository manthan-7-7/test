import { LayoutDashboard, Users, BookOpen } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Vedaleo
        </h1>
      </div>

      <nav className="space-y-3">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer">
          <Users size={20} />
          <span>Students</span>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 cursor-pointer">
          <BookOpen size={20} />
          <span>Classes</span>
        </div>
      </nav>
    </aside>
  );
}