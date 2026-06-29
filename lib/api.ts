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

export type EmployeeFormData = {
  employee_code: string;
  name: string;
  gender?: string;
  phone?: string;
  email?: string;
  department?: string;
  position?: string;
  salary: number;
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

async function getJsonResponse(response: Response) {
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(result?.detail || result?.message || "Something went wrong");
  }

  return result;
}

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

  return getJsonResponse(response);
}

export async function getEmployees(search?: string): Promise<Employee[]> {
  const url = `${API_URL}/api/employees${
    search ? `?search=${encodeURIComponent(search)}` : ""
  }`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  return getJsonResponse(response);
}

export async function getEmployeeById(id: number): Promise<Employee> {
  const response = await fetch(`${API_URL}/api/employees/${id}`, {
    cache: "no-store",
  });

  return getJsonResponse(response);
}

export async function createEmployee(data: EmployeeFormData) {
  const response = await fetch(`${API_URL}/api/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return getJsonResponse(response);
}

export async function updateEmployee(id: number, data: EmployeeFormData) {
  const response = await fetch(`${API_URL}/api/employees/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return getJsonResponse(response);
}

export async function removeEmployee(id: number) {
  const response = await fetch(`${API_URL}/api/employees/${id}`, {
    method: "DELETE",
  });

  return getJsonResponse(response);
}

export async function getTotalPayrollBudget(): Promise<{
  total_budget: number;
}> {
  const response = await fetch(`${API_URL}/api/payroll/total-budget`, {
    cache: "no-store",
  });

  return getJsonResponse(response);
}