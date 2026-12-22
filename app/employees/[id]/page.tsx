import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { employees, getEmployeeById } from "@/data/employees";

interface EmployeeProfilePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return employees.map((employee) => ({
    id: employee.id,
  }));
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ProfileSkeleton() {
  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden animate-pulse">
      <div className="h-24 bg-slate-200" />
      <div className="p-8">
        <div className="h-7 w-48 bg-slate-200 rounded mb-2" />
        <div className="h-5 w-36 bg-slate-100 rounded mb-8" />
        <div className="grid gap-4 sm:grid-cols-2 mb-6">
          <div className="h-16 bg-slate-100 rounded-xl" />
          <div className="h-16 bg-slate-100 rounded-xl" />
          <div className="h-16 bg-slate-100 rounded-xl" />
          <div className="h-16 bg-slate-100 rounded-xl" />
        </div>
        <div className="h-20 bg-slate-100 rounded-xl" />
      </div>
    </div>
  );
}

async function EmployeeProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = getEmployeeById(id);

  if (!employee) {
    notFound();
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-blue-900 px-6 sm:px-8 py-8 text-white flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 border border-white/20 text-white text-xl font-bold shadow-sm">
          {getInitials(employee.name)}
        </div>
        <div>
          <span className="inline-flex items-center rounded-full bg-blue-500/20 border border-blue-300/30 px-3 py-0.5 text-xs font-medium text-blue-100 mb-2">
            {employee.department}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {employee.name}
          </h1>
          <p className="text-blue-200 font-medium mt-0.5">{employee.role}</p>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <dl className="grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Employee ID
            </dt>
            <dd className="text-slate-900 font-medium mt-1 tabular-nums">
              #{employee.id}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Department
            </dt>
            <dd className="text-slate-900 font-medium mt-1">
              {employee.department}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Email
            </dt>
            <dd className="text-slate-900 font-medium mt-1 break-all">
              {employee.email}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Location
            </dt>
            <dd className="text-slate-900 font-medium mt-1">
              {employee.location}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Joined
            </dt>
            <dd className="text-slate-900 font-medium mt-1">
              {employee.joinedDate}
            </dd>
          </div>
        </dl>

        <div className="rounded-xl bg-blue-50/40 border border-blue-100 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-blue-900 mb-2">
            About
          </h2>
          <p className="text-slate-700 leading-relaxed">{employee.bio}</p>
        </div>
      </div>
    </article>
  );
}

export default function EmployeeProfilePage({
  params,
}: EmployeeProfilePageProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/employees"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-blue-200 hover:text-blue-900 hover:bg-blue-50/40 transition-all duration-200"
      >
        &larr; Back to Employee Directory
      </Link>

      <Suspense fallback={<ProfileSkeleton />}>
        <EmployeeProfile params={params} />
      </Suspense>
    </div>
  );
}
