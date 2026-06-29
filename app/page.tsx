import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";
import DashboardCharts from "@/components/DashboardCharts";
import { getEmployees, getTotalPayrollBudget } from "@/lib/api";
import {
  Pencil,
  Plus,
  UserCheck,
  UserX,
  Users,
  Wallet,
} from "lucide-react";

export default async function HomePage() {
  const employees = await getEmployees();
  const budget = await getTotalPayrollBudget();

  const activeEmployees = employees.filter(
    (employee) => employee.status === "active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status !== "active"
  ).length;

  const latestEmployees = employees.slice(0, 5);

  return (
    <AdminLayout
      title="Dashboard"
      subtitle="Overview of employees, payroll budget and monthly trends"
      actions={
        <Link
          href="/employees/create"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Employee
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Employees
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {employees.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Users size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Active Employees
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {activeEmployees}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <UserCheck size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Inactive Employees
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {inactiveEmployees}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <UserX size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Payroll Budget
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                ${budget.total_budget.toFixed(2)}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Wallet size={24} />
            </div>
          </div>
        </div>
      </div>

      <DashboardCharts employees={employees} />

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Latest Employees
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Recently added employee records
            </p>
          </div>

          <Link
            href="/employees"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto p-6">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 text-sm text-slate-600">
                <th className="px-4 py-3 font-semibold">Code</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Position</th>
                <th className="px-4 py-3 text-right font-semibold">Salary</th>
                <th className="px-4 py-3 text-center font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {latestEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-100 text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4 font-semibold text-slate-900">
                    {employee.employee_code}
                  </td>

                  <td className="px-4 py-4 text-slate-700">
                    {employee.name}
                  </td>

                  <td className="px-4 py-4 text-slate-700">
                    {employee.department || "-"}
                  </td>

                  <td className="px-4 py-4 text-slate-700">
                    {employee.position || "-"}
                  </td>

                  <td className="px-4 py-4 text-right font-bold text-slate-900">
                    ${Number(employee.salary).toFixed(2)}
                  </td>

                  <td className="px-4 py-4 text-center">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        employee.status === "active"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-red-50 text-red-700 ring-1 ring-red-200"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-right">
                    <Link
                      href={`/employees/${employee.id}/edit`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                    >
                      <Pencil size={16} />
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}

              {latestEmployees.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center">
                    <p className="font-medium text-slate-700">
                      No employees found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Add your first employee to see dashboard data.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}