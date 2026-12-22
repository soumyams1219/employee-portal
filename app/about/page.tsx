import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Employee Portal",
  description: "Learn more about the Employee Portal application.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 sm:p-10">
        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-800 mb-4">
          Overview
        </span>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
          About Employee Portal
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
          Employee Portal is a streamlined internal web application built to
          present team member profiles, roles, and department information in a
          clean, accessible format.
        </p>

        <p className="text-slate-600 leading-relaxed mb-8">
          It demonstrates core Next.js App Router patterns including file-system
          routing, a shared root layout, dynamic profile routes, and custom
          not-found handling with TypeScript and Tailwind CSS.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/employees"
            className="inline-flex items-center justify-center rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 transition-all duration-200"
          >
            Browse Employee Directory &rarr;
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-900 transition-all duration-200"
          >
            Back to Home
          </Link>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-2">
            Server-First Architecture
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Built with React Server Components and Next.js{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-blue-900">
              next/link
            </code>{" "}
            navigation for fast client-side transitions without full page
            reloads.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-2">
            Type-Safe Directory
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every employee record and route parameter is checked by TypeScript,
            with graceful 404 handling for invalid employee IDs.
          </p>
        </div>
      </div>
    </div>
  );
}
