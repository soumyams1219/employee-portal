import Link from "next/link";
import { employees } from "@/data/employees";

export default function HomePage() {
  const departmentCount = new Set(employees.map((e) => e.department)).size;

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 sm:p-12">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-800 mb-5">
            Internal Team Hub
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Welcome to{" "}
            <span className="text-blue-800">Employee Portal</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
            Manage, search, and explore team member profiles, roles, and
            department details in one organized workspace.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/employees"
              className="inline-flex items-center justify-center rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 hover:shadow transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              View Employee Directory &rarr;
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-900 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              About Portal
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Team Size
          </p>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {employees.length}
          </p>
          <p className="text-sm text-slate-600 mt-1">
            Active employee profiles available in the directory.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Departments
          </p>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {departmentCount}
          </p>
          <p className="text-sm text-slate-600 mt-1">
            Cross-functional teams from Engineering to HR.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Instant Navigation
          </p>
          <p className="text-3xl font-bold text-slate-900">App Router</p>
          <p className="text-sm text-slate-600 mt-1">
            Fast Server Components with dynamic profile routing.
          </p>
        </div>
      </section>
    </div>
  );
}
