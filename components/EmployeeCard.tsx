import Link from "next/link";
import type { Employee } from "@/data/employees";

interface EmployeeCardProps {
  employee: Employee;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  return (
    <article className="group rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-blue-900 font-bold text-sm">
            {getInitials(employee.name)}
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {employee.department}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-slate-900 group-hover:text-blue-900 transition-colors">
          {employee.name}
        </h2>
        <p className="text-sm font-medium text-blue-700 mt-0.5">
          {employee.role}
        </p>

        <div className="mt-4 space-y-1.5 text-sm text-slate-600">
          <p className="truncate">{employee.email}</p>
          <p className="text-xs text-slate-500">{employee.location}</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <Link
          href={`/employees/${employee.id}`}
          className="inline-flex w-full items-center justify-center rounded-xl bg-blue-50/80 px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-900 hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        >
          View Profile &rarr;
        </Link>
      </div>
    </article>
  );
}
