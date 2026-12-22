import type { Metadata } from "next";
import EmployeeCard from "@/components/EmployeeCard";
import { employees } from "@/data/employees";

export const metadata: Metadata = {
  title: "Employee Directory | Employee Portal",
  description: "Browse team members in the Employee Portal directory.",
};

export default function EmployeesPage() {
  const departmentCount = new Set(employees.map((e) => e.department)).size;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-800 mb-3">
            Team Roster
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Employee Directory
          </h1>
          <p className="text-base text-slate-600 mt-2">
            Select any team member below to view their complete profile.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-white border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="tabular-nums">
            {employees.length} Employees &middot; {departmentCount} Departments
          </span>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {employees.map((employee) => (
          <EmployeeCard key={employee.id} employee={employee} />
        ))}
      </div>
    </div>
  );
}
