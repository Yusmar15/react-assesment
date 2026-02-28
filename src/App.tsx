import { Outlet } from "react-router-dom";
import FilterSidebar from "./components/FilterSidebar";
import Breadcrumb from "./components/Breadcrumb";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 grid grid-cols-[280px_1fr]">
      <aside className="bg-white border-r px-6 py-6">
        <FilterSidebar />
      </aside>

      <div className="flex flex-col">
        <header className="h-14 border-b bg-white flex items-center px-10">
          <Breadcrumb />
        </header>

        <main className="flex-1 flex items-center justify-center">
          <Outlet />
        </main>
      </div>
    </div>
  );
}