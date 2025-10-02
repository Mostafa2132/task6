import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";

export default function Layout({ children }) {
  return (
    <>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-950">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="p-6 overflow-y-auto">
            <Outlet>
              <ScrollRestoration />
              {children}
            </Outlet>
          </main>
        </div>
      </div>
    </>
  );
}
