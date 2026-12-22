import Link from "next/link";

export default function EmployeeNotFound() {
  return (
    <div className="py-12 max-w-lg mx-auto">
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 sm:p-10 text-center">
        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-800 mb-4">
          404 &mdash; Not Found
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3">
          Employee Not Found
        </h1>

        <p className="text-slate-600 leading-relaxed mb-8">
          We could not find an employee matching that ID. The record may have
          been removed or the URL may be incorrect.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/employees"
            className="inline-flex items-center justify-center rounded-xl bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-all duration-200"
          >
            Return to Employee Directory
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-900 transition-all duration-200"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
