import { redirect } from "next/navigation";

type UpdateEmployeePageProps = {
  searchParams: Promise<{
    id?: string | string[];
  }>;
};

export default async function UpdateEmployeePage({
  searchParams,
}: UpdateEmployeePageProps) {
  const params = await searchParams;
  const employeeId = Array.isArray(params.id) ? params.id[0] : params.id;

  if (employeeId) {
    redirect(`/employees/${employeeId}/edit`);
  }

  redirect("/employees");
}
