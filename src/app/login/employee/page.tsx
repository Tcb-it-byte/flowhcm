import Link from "next/link";

export default function EmployeeLoginPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
        Employee Login
      </h1>
      <p className="mt-2 text-sm text-zinc-500">Not started yet.</p>
      <Link
        href="/"
        className="mt-6 text-sm text-zinc-600 underline underline-offset-4 hover:text-zinc-900"
      >
        Back
      </Link>
    </main>
  );
}
