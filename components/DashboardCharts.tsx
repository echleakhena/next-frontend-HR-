"use client";

import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Employee } from "@/lib/api";

type DashboardChartsProps = {
  employees: Employee[];
};

function getMonthLabel(date: Date) {
  return date.toLocaleString("en-US", {
    month: "short",
  });
}

function buildChartData(employees: Employee[]) {
  const today = new Date();

  const months = Array.from({ length: 6 }).map((_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - (5 - index), 1);

    return {
      label: getMonthLabel(date),
      month: date.getMonth(),
      year: date.getFullYear(),
    };
  });

  return months.map((monthInfo) => {
    const monthEnd = new Date(monthInfo.year, monthInfo.month + 1, 0);

    const employeesUntilMonth = employees.filter((employee) => {
      if (!employee.created_at) {
        return true;
      }

      const createdAt = new Date(employee.created_at);

      return createdAt <= monthEnd;
    });

    const activeEmployeesUntilMonth = employeesUntilMonth.filter(
      (employee) => employee.status === "active"
    );

    const payroll = activeEmployeesUntilMonth.reduce((total, employee) => {
      return total + Number(employee.salary || 0);
    }, 0);

    return {
      month: monthInfo.label,
      employees: employeesUntilMonth.length,
      payroll,
    };
  });
}

export default function DashboardCharts({ employees }: DashboardChartsProps) {
  const chartData = buildChartData(employees);

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Employee Growth
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Total employees by month
          </p>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="month"
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              />
              <Line
                type="monotone"
                dataKey="employees"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{
                  r: 4,
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Payroll Trend
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Active employee salary budget by month
          </p>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="month"
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                formatter={(value) => [`$${Number(value).toFixed(2)}`, "Payroll"]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              />
              <Line
                type="monotone"
                dataKey="payroll"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{
                  r: 4,
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}