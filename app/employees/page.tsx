"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import {
  Employee,
  getEmployees,
  getTotalPayrollBudget,
  removeEmployee,
} from "@/lib/api";
import {
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  UserCheck,
  UserX,
  Users,
  Wallet,
} from "lucide-react";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [totalBudget, setTotalBudget] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async (searchValue = "") => {
    setLoading(true);

    try {
      const employeeData = await getEmployees(searchValue);
      const budgetData = await getTotalPayrollBudget();

      setEmployees(employeeData);
      setTotalBudget(budgetData.total_budget);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => loadData());
  }, [loadData]);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await loadData(search);
  }

  async function handleRemove(id: number) {
    const confirmRemove = confirm(
      "Are you sure you want to remove this employee?"
    );

    if (!confirmRemove) {
      return;
    }

    try {
      await removeEmployee(id);
      await loadData(search);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to remove employee");
    }
  }

  const activeEmployees = employees.filter(
    (employee) => employee.status === "active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status !== "active"
  ).length;

  return (
    <AdminLayout
      title="Employees"
      subtitle="Manage employee records, salary information and employee status"
      actions={
        <Link
          href="/employees/create"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add New Employee
        </Link>
      }
    >
      <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-4">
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
                ${totalBudget.toFixed(2)}
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Wallet size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-6 py-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Employee List
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search, view and manage all employee records
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search EMP001, name, phone..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:w-80"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Search size={17} />
              Search
            </button>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                loadData("");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw size={17} />
              Reset
            </button>
          </form>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
            <Loader2 size={22} className="animate-spin" />
            <span className="text-sm font-medium">Loading employees...</span>
          </div>
        ) : (
          <div className="overflow-x-auto p-6">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-50 text-sm text-slate-600">
                  <th className="px-4 py-3 font-semibold">Code</th>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Position</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Salary
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Status
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-slate-100 text-sm transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {employee.employee_code}
                    </td>

                    <td className="px-4 py-4 text-slate-700">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                          {employee.name.charAt(0).toUpperCase()}
                        </div>

                        <span className="font-medium">{employee.name}</span>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-slate-700">
                      {employee.phone || "-"}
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

                    <td className="px-4 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <Link
                          href={`/employees/${employee.id}/edit`}
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                        >
                          <Pencil size={15} />
                          Edit
                        </Link>

                        <button
                          onClick={() => handleRemove(employee.id)}
                          className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {employees.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-14 text-center">
                      <div className="mx-auto flex max-w-sm flex-col items-center">
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                          <Users size={26} />
                        </div>

                        <p className="font-semibold text-slate-700">
                          No employees found
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Add a new employee or change your search keyword.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
