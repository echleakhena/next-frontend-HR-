import AdminLayout from "@/components/AdminLayout";
import { getEmployees, getTotalPayrollBudget } from "@/lib/api";
import { Banknote, TrendingUp, Users, Wallet } from "lucide-react";

export default async function PayrollPage() {
  const employees = await getEmployees();
  const budget = await getTotalPayrollBudget();

  const activeEmployees = employees.filter(
    (employee) => employee.status === "active"
  );

  const averageSalary =
    activeEmployees.length > 0
      ? budget.total_budget / activeEmployees.length
      : 0;

  return (
    <AdminLayout
      title="Payroll"
      subtitle="Manage payroll budget and active employee salaries"
    >
      <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Active Employees
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {activeEmployees.length}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Users size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Payroll Budget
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

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Average Salary
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                ${averageSalary.toFixed(2)}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Payroll List</h2>
            <p className="mt-1 text-sm text-slate-500">
              Active employees included in the current payroll budget
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 md:flex">
            <Banknote size={22} />
          </div>
        </div>

        <div className="overflow-x-auto p-6">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="rounded-lg bg-slate-50 text-sm text-slate-600">
                <th className="px-4 py-3 font-semibold">Employee Code</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Position</th>
                <th className="px-4 py-3 font-semibold text-right">Salary</th>
              </tr>
            </thead>

            <tbody>
              {activeEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-slate-100 text-sm hover:bg-slate-50"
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
                </tr>
              ))}

              {activeEmployees.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                        <Users size={24} />
                      </div>

                      <p className="font-medium text-slate-700">
                        No active employees found
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Add active employees first to calculate payroll.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

            {activeEmployees.length > 0 && (
              <tfoot>
                <tr className="bg-slate-50">
                  <td
                    colSpan={4}
                    className="px-4 py-4 text-right font-bold text-slate-900"
                  >
                    Total Payroll
                  </td>

                  <td className="px-4 py-4 text-right text-lg font-bold text-blue-600">
                    ${budget.total_budget.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}