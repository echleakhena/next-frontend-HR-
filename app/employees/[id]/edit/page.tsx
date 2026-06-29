"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AdminLayout from "@/components/AdminLayout";
import { Employee, getEmployeeById, updateEmployee } from "@/lib/api";
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Building2,
  DollarSign,
  Mail,
  Phone,
  Save,
  User,
  UserCog,
  Users,
} from "lucide-react";

export default function EditEmployeePage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const rawEmployeeId = Array.isArray(params.id) ? params.id[0] : params.id;
  const employeeId = Number(rawEmployeeId);
  const isValidEmployeeId = Number.isFinite(employeeId) && employeeId > 0;

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(isValidEmployeeId);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchEmployee() {
      try {
        setError("");
        setLoading(true);

        const data = await getEmployeeById(employeeId);
        setEmployee(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to load employee");
      } finally {
        setLoading(false);
      }
    }

    if (isValidEmployeeId) {
      fetchEmployee();
    }
  }, [employeeId, isValidEmployeeId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSaving(true);

    const formData = new FormData(event.currentTarget);

    try {
      await updateEmployee(employeeId, {
        employee_code: String(formData.get("employee_code") || ""),
        name: String(formData.get("name") || ""),
        gender: String(formData.get("gender") || ""),
        phone: String(formData.get("phone") || ""),
        email: String(formData.get("email") || ""),
        department: String(formData.get("department") || ""),
        position: String(formData.get("position") || ""),
        salary: Number(formData.get("salary") || 0),
      });

      router.push("/employees");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminLayout
      title="Edit Employee"
      subtitle="Edit employee information and save changes to the HRM database"
      actions={
        <button
          type="button"
          onClick={() => router.push("/employees")}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft size={18} />
          Back to Employees
        </button>
      }
    >
      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Loading employee...
        </div>
      ) : !employee ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-700">
          {isValidEmployeeId ? error || "Employee not found." : "Invalid employee ID."}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <UserCog size={24} />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Employee Information
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Update the employee details below
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {error && (
                  <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 gap-5 md:grid-cols-2"
                >
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Employee Code <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Users
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="employee_code"
                        required
                        defaultValue={employee.employee_code}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="EMP001"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="name"
                        required
                        defaultValue={employee.name}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="Employee name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Gender
                    </label>

                    <select
                      name="gender"
                      defaultValue={employee.gender || ""}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="phone"
                        defaultValue={employee.phone || ""}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="012345678"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="email"
                        type="email"
                        defaultValue={employee.email || ""}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="employee@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Department
                    </label>

                    <div className="relative">
                      <Building2
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="department"
                        defaultValue={employee.department || ""}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="IT"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Position
                    </label>

                    <div className="relative">
                      <Briefcase
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="position"
                        defaultValue={employee.position || ""}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="Developer"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Salary <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <DollarSign
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        name="salary"
                        type="number"
                        step="0.01"
                        required
                        defaultValue={employee.salary}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        placeholder="500"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 md:col-span-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <Save size={18} />
                      {saving ? "Updating..." : "Update Employee"}
                    </button>

                    <button
                      type="button"
                      onClick={() => router.push("/employees")}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <ArrowLeft size={18} />
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="xl:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <UserCog size={28} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                Employee Update
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Update employee information. After saving, the employee list and
                payroll budget calculation will use the latest data.
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-700">
                    Required Fields
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Employee code, name, and salary are required.
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-blue-700">
                    Payroll Note
                  </p>
                  <p className="mt-1 text-sm text-blue-600">
                    Updated salary will be included automatically in payroll
                    budget.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
