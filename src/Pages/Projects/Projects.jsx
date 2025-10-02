import { projects } from "../../../Data/Data";

export default function Projects() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
        📂 Projects
      </h3>

      {/* 📱 Responsive Wrapper */}
      <div className="overflow-x-auto hidden sm:block">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
              <th className="px-4 py-3 font-semibold">Project</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr
                key={i}
                className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b last:border-none"
              >
                {/* Project Name */}
                <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-100">
                  {p.name}
                </td>

                {/* Status with Badge */}
                <td className="px-4 py-3">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full 
                      ${
                        p.status === "Completed"
                          ? "bg-green-100 text-green-600 dark:bg-green-700 dark:text-green-100"
                          : p.status === "In Progress"
                          ? "bg-blue-100 text-blue-600 dark:bg-blue-700 dark:text-blue-100"
                          : "bg-yellow-100 text-yellow-600 dark:bg-yellow-700 dark:text-yellow-100"
                      }`}
                  >
                    {p.status}
                  </span>
                </td>

                {/* Deadline */}
                <td className="px-4 py-3">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {p.deadline}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📱 Mobile View as Cards */}
      <div className="space-y-4 sm:hidden">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-4 border rounded-lg shadow-sm bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
          >
            <h4 className="font-semibold text-gray-800 dark:text-gray-100">
              {p.name}
            </h4>
            <p className="mt-2">
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full 
                  ${
                    p.status === "Completed"
                      ? "bg-green-100 text-green-600 dark:bg-green-700 dark:text-green-100"
                      : p.status === "In Progress"
                      ? "bg-blue-100 text-blue-600 dark:bg-blue-700 dark:text-blue-100"
                      : "bg-yellow-100 text-yellow-600 dark:bg-yellow-700 dark:text-yellow-100"
                  }`}
              >
                {p.status}
              </span>
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Deadline: {p.deadline}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
