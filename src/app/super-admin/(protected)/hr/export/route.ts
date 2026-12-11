import { NextResponse } from "next/server";
import { rethrowControlFlow } from "@/lib/control-flow";
import { ForbiddenError } from "@/lib/rbac";
import { exportHrCsv } from "@/server/services/hr";

export async function GET(request: Request) {
  const url = new URL(request.url);
  try {
    const csv = await exportHrCsv({
      q: url.searchParams.get("q") ?? "",
      departmentId: url.searchParams.get("department") ?? "",
      status: url.searchParams.get("status") ?? "All",
    });
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="hr-accounts.csv"',
      },
    });
  } catch (error) {
    rethrowControlFlow(error);
    if (error instanceof ForbiddenError) {
      return new NextResponse("Forbidden", { status: 403 });
    }
    throw error;
  }
}
