"use client";

import { FormEvent, useMemo, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import {
  createEmployee,
  Employee,
  getEmployeeById,
  getEmployees,
  getTotalPayrollBudget,
  removeEmployee,
} from "@/lib/api";
import { RotateCcw, Terminal } from "lucide-react";

type TerminalMode = "menu" | "add" | "search" | "remove" | "closed";

type TerminalLine = {
  id: number;
  text: string;
  tone?: "command" | "success" | "error" | "muted";
};

const menuText = [
  "================================",
  "       HRM SYSTEM MAIN MENU",
  "================================",
  "1. Add New Employee",
  "2. View All Employees",
  "3. Search Employee by ID",
  "4. Remove Employee",
  "5. View Total Payroll Budget",
  "6. Exit System",
  "================================",
];

function formatMoney(value: number) {
  return `$${Number(value).toFixed(2)}`;
}

function formatEmployee(employee: Employee) {
  return [
    `ID: ${employee.id}`,
    `Code: ${employee.employee_code}`,
    `Name: ${employee.name}`,
    `Position: ${employee.position || "-"}`,
    `Salary: ${formatMoney(employee.salary)}`,
    `Status: ${employee.status}`,
  ];
}

function formatEmployeeTable(employees: Employee[]) {
  if (employees.length === 0) {
    return ["No employees found."];
  }

  const rows = employees.map((employee) => {
    const code = employee.employee_code.padEnd(10, " ");
    const name = employee.name.padEnd(22, " ");
    const position = (employee.position || "-").padEnd(18, " ");
    const salary = formatMoney(employee.salary).padStart(10, " ");

    return `${code} ${name} ${position} ${salary}`;
  });

  return [
    "CODE       NAME                   POSITION               SALARY",
    "----------------------------------------------------------------",
    ...rows,
  ];
}

export default function TerminalPage() {
  const [mode, setMode] = useState<TerminalMode>("menu");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    menuText.map((text, index) => ({
      id: index + 1,
      text,
      tone: "muted",
    }))
  );

  const prompt = useMemo(() => {
    if (mode === "add") {
      return "Enter ID, Name, Position, Salary:";
    }

    if (mode === "search") {
      return "Enter employee ID:";
    }

    if (mode === "remove") {
      return "Enter employee ID to remove:";
    }

    if (mode === "closed") {
      return "System closed.";
    }

    return "Select an option (1-6):";
  }, [mode]);

  function append(newLines: Omit<TerminalLine, "id">[]) {
    setLines((current) => [
      ...current,
      ...newLines.map((line, index) => ({
        ...line,
        id: current.length + index + 1,
      })),
    ]);
  }

  function resetTerminal() {
    setMode("menu");
    setInput("");
    setLines(
      menuText.map((text, index) => ({
        id: index + 1,
        text,
        tone: "muted",
      }))
    );
  }

  async function findEmployee(value: string) {
    const keyword = value.trim();
    const numericId = Number(keyword);

    if (Number.isInteger(numericId) && numericId > 0) {
      try {
        return await getEmployeeById(numericId);
      } catch {
        const employees = await getEmployees(keyword);
        return employees.find(
          (employee) =>
            employee.employee_code.toLowerCase() === keyword.toLowerCase()
        );
      }
    }

    const employees = await getEmployees(keyword);
    return employees.find(
      (employee) =>
        employee.employee_code.toLowerCase() === keyword.toLowerCase()
    );
  }

  async function handleMenuCommand(command: string) {
    if (command === "1") {
      setMode("add");
      append([
        {
          text: "Use this format: EMP001, Sok Dara, Developer, 500",
          tone: "muted",
        },
      ]);
      return;
    }

    if (command === "2") {
      const employees = await getEmployees();
      append(formatEmployeeTable(employees).map((text) => ({ text })));
      return;
    }

    if (command === "3") {
      setMode("search");
      return;
    }

    if (command === "4") {
      setMode("remove");
      return;
    }

    if (command === "5") {
      const budget = await getTotalPayrollBudget();
      append([
        {
          text: `Total Payroll Budget: ${formatMoney(budget.total_budget)}`,
          tone: "success",
        },
      ]);
      return;
    }

    if (command === "6") {
      setMode("closed");
      append([{ text: "Exit System. Program closed.", tone: "success" }]);
      return;
    }

    append([{ text: "Invalid option. Please select 1-6.", tone: "error" }]);
  }

  async function handleAddCommand(command: string) {
    const [employeeCode, name, position, salaryText] = command
      .split(",")
      .map((part) => part.trim());
    const salary = Number(salaryText);

    if (!employeeCode || !name || !position || !Number.isFinite(salary)) {
      append([
        {
          text: "Invalid format. Example: EMP001, Sok Dara, Developer, 500",
          tone: "error",
        },
      ]);
      return;
    }

    await createEmployee({
      employee_code: employeeCode,
      name,
      position,
      salary,
      gender: "",
      phone: "",
      email: "",
      department: "",
    });

    setMode("menu");
    append([
      {
        text: `Employee ${employeeCode} added successfully.`,
        tone: "success",
      },
    ]);
  }

  async function handleSearchCommand(command: string) {
    const employee = await findEmployee(command);
    setMode("menu");

    if (!employee) {
      append([{ text: "Employee not found.", tone: "error" }]);
      return;
    }

    append(formatEmployee(employee).map((text) => ({ text })));
  }

  async function handleRemoveCommand(command: string) {
    const employee = await findEmployee(command);
    setMode("menu");

    if (!employee) {
      append([{ text: "Employee not found.", tone: "error" }]);
      return;
    }

    await removeEmployee(employee.id);
    append([
      {
        text: `Employee ${employee.employee_code} removed successfully.`,
        tone: "success",
      },
    ]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim();
    if (!command || busy || mode === "closed") {
      return;
    }

    setInput("");
    setBusy(true);
    append([{ text: `${prompt} ${command}`, tone: "command" }]);

    try {
      if (mode === "add") {
        await handleAddCommand(command);
      } else if (mode === "search") {
        await handleSearchCommand(command);
      } else if (mode === "remove") {
        await handleRemoveCommand(command);
      } else {
        await handleMenuCommand(command);
      }
    } catch (error) {
      append([
        {
          text: error instanceof Error ? error.message : "Command failed.",
          tone: "error",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminLayout
      title="Terminal"
      subtitle="Run HR system commands from a terminal-style menu"
      actions={
        <button
          type="button"
          onClick={resetTerminal}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <RotateCcw size={18} />
          Reset
        </button>
      }
    >
      <section className="max-w-5xl">
        <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#181a1b] shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-700 bg-[#111315] px-4 py-3 text-slate-300">
            <Terminal size={18} />
            <span className="text-sm font-semibold">HR System Terminal</span>
          </div>

          <div className="min-h-[560px] overflow-x-auto p-6 font-mono text-[15px] leading-7 text-slate-300">
            {lines.map((line) => (
              <pre
                key={line.id}
                className={`whitespace-pre-wrap ${
                  line.tone === "command"
                    ? "text-emerald-300"
                    : line.tone === "success"
                      ? "text-green-400"
                      : line.tone === "error"
                        ? "text-red-400"
                        : "text-slate-400"
                }`}
              >
                {line.text}
              </pre>
            ))}

            <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
              <span className="shrink-0 text-slate-300">{prompt}</span>
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                disabled={busy || mode === "closed"}
                className="min-w-0 flex-1 border-none bg-transparent font-mono text-green-400 caret-red-500 outline-none disabled:cursor-not-allowed disabled:text-slate-500"
                autoFocus
              />
              {busy && <span className="text-slate-500">running...</span>}
            </form>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}
