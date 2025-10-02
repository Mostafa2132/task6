import { useState, useEffect } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const notifications = [
    { id: 1, text: '🎉 Project "Landing Page" completed', time: "2h ago" },
    { id: 2, text: "🚀 New task assigned: Dashboard redesign", time: "5h ago" },
    { id: 3, text: "📅 Meeting scheduled for Friday", time: "1d ago" },
  ];

  // Load dark mode from localStorage
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  return (
    <header className="flex justify-between items-center bg-white dark:bg-gray-900 shadow px-6 py-4 relative transition">
      {/* Logo / Title */}
      <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
        Freelance Admin
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="relative text-gray-600 dark:text-gray-300 hover:text-indigo-600"
          >
            <FaBell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {notifications.length}
            </span>
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg shadow-lg z-50">
              <div className="p-3 border-b dark:border-gray-700 font-semibold text-gray-700 dark:text-gray-200">
                Notifications
              </div>
              <ul className="max-h-60 overflow-y-auto">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-600 dark:text-gray-300 border-b dark:border-gray-700 last:border-b-0"
                  >
                    <p>{n.text}</p>
                    <span className="text-xs text-gray-400">{n.time}</span>
                  </li>
                ))}
              </ul>
              <div className="p-2 text-center text-indigo-600 dark:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer text-sm font-medium">
                View All
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
          <FaUserCircle size={28} />
          <span className="hidden md:inline font-medium">John Doe</span>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          id="theme-toggle"
          className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 transition"
        >
          {darkMode ? (
            // Sun Icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-sun"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            // Moon Icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feather feather-moon"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
