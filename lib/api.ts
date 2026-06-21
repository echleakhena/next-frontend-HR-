export type Employee = {
  id: number;
  employee_code: string;
  name: string;
  gender: string | null;
  phone: string | null;
  email: string | null;
  department: string | null;
  position: string | null;
  salary: number;
  status: string;
  created_at: string;
};

export type LoginResponse = {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    username: string;
    role: string;
    status: string;
  };
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function loginUser(data: {
  username: string;
  password: string;
}): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Login failed");
  }

  return result;
}

export async function getEmployees(search?: string): Promise<Employee[]> {
  const url = `${API_URL}/api/employees${
    search ? `?search=${encodeURIComponent(search)}` : ""
  }`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load employees");
  }

  return response.json();
}

export async function createEmployee(data: {
  employee_code: string;
  name: string;
  gender?: string;
  phone?: string;
  email?: string;
  department?: string;
  position?: string;
  salary: number;
}) {
  const response = await fetch(`${API_URL}/api/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Failed to create employee");
  }

  return result;
}

export async function removeEmployee(id: number) {
  const response = await fetch(`${API_URL}/api/employees/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || "Failed to remove employee");
  }

  return result;
}

export async function getTotalPayrollBudget(): Promise<{
  total_budget: number;
}> {
  const response = await fetch(`${API_URL}/api/payroll/total-budget`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load payroll budget");
  }

  return response.json();
}