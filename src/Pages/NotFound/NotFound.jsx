import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 px-6">
      <FaExclamationTriangle className="text-6xl text-indigo-600 dark:text-indigo-400 mb-6 animate-bounce" />
      <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
        404
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 text-center">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
