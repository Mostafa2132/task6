// src/pages/Overview.js
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Overview() {
  // بيانات الـ Bar Chart (Earnings)
  const earningsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Earnings ($)",
        data: [500, 700, 400, 900, 1200, 800],
        backgroundColor: "rgba(99, 102, 241, 0.8)", // Indigo
        borderRadius: 8,
      },
    ],
  };

  const earningsOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top", labels: { color: "#555" } },
      title: {
        display: true,
        text: "Monthly Earnings",
        color: "#111",
        font: { size: 18 },
      },
    },
    scales: {
      x: { ticks: { color: "#555" } },
      y: { ticks: { color: "#555" } },
    },
  };

  // بيانات الـ Pie Chart (Tasks)
  const tasksData = {
    labels: ["Completed", "In Progress", "Pending"],
    datasets: [
      {
        data: [12, 7, 5],
        backgroundColor: [
          "rgba(34, 197, 94, 0.8)", // Green
          "rgba(59, 130, 246, 0.8)", // Blue
          "rgba(239, 68, 68, 0.8)", // Red
        ],
      },
    ],
  };

  return (
    <div className="p-6 space-y-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        📊 Dashboard Overview
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
            Total Projects
          </h3>
          <p className="text-2xl font-bold text-indigo-600">24</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
            Earnings
          </h3>
          <p className="text-2xl font-bold text-green-600">$12,400</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
            Tasks Due
          </h3>
          <p className="text-2xl font-bold text-red-600">5</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <Bar data={earningsData} options={earningsOptions} />
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
          <Pie data={tasksData} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          🕒 Recent Activity
        </h3>

        <div className="space-y-4">
          {/* Activity 1 */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600 text-xl">
              🎉
            </div>
            <div className="flex-1">
              <p className="text-gray-800 dark:text-gray-200 font-medium">
                Project <span className="font-semibold">"Landing Page"</span>{" "}
                completed
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                2 hours ago
              </span>
            </div>
          </div>

          {/* Activity 2 */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 text-xl">
              🚀
            </div>
            <div className="flex-1">
              <p className="text-gray-800 dark:text-gray-200 font-medium">
                New task:{" "}
                <span className="font-semibold">Dashboard Redesign</span>
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Yesterday
              </span>
            </div>
          </div>

          {/* Activity 3 */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600 text-xl">
              📅
            </div>
            <div className="flex-1">
              <p className="text-gray-800 dark:text-gray-200 font-medium">
                Meeting scheduled for{" "}
                <span className="font-semibold">Friday</span>
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                3 days ago
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
