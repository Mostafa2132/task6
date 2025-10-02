import { FaHome, FaProjectDiagram, FaUser } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <>
      {/* Sidebar للشاشات الكبيرة */}
      <aside className="w-64 bg-gray-900 text-gray-200 hidden md:flex flex-col">
        <div className="p-6 text-2xl font-bold text-white">Dashboard</div>
        <nav className="flex-1 px-4 space-y-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded  ${
                isActive ? "bg-gray-700" : "hover:bg-gray-700"
              }`
            }
          >
            <FaHome /> Overview
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded  ${
                isActive ? "bg-gray-700" : "hover:bg-gray-700"
              }`
            }
          >
            <FaProjectDiagram /> Projects
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded  ${
                isActive ? "bg-gray-700" : "hover:bg-gray-700"
              }`
            }
          >
            <FaUser /> Profile
          </NavLink>
        </nav>
      </aside>

      {/* Navbar أفقي للشاشات الصغيرة */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 text-gray-200 flex justify-around py-3 shadow-inner z-50">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm ${
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }`
          }
        >
          <FaHome size={18} />
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm ${
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }`
          }
        >
          <FaProjectDiagram size={18} />
          <span>Projects</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm ${
              isActive ? "text-indigo-400" : "hover:text-indigo-400"
            }`
          }
        >
          <FaUser size={18} />
          <span>Profile</span>
        </NavLink>
      </nav>
    </>
  );
}
