"use server";

import { AccountAccessError, newPasswordSchema, setPasswordWithToken } from "@/lib/auth/account-access";
import { rethrowControlFlow } from "@/lib/control-flow";

export type SetPasswordState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  message?: string;
};

function fieldErrorsFrom(error: { issues: { path: PropertyKey[]; message: string }[] }) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return fieldErrors;
}

export async function setPasswordAction(
  _prev: SetPasswordState,
  formData: FormData,
): Promise<SetPasswordState> {
  const token = formData.get("token");
  const parsed = newPasswordSchema.safeParse({
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    const fieldErrors = fieldErrorsFrom(parsed.error);
    return {
      ok: false,
      fieldErrors,
      error: Object.values(fieldErrors)[0] ?? "Check the password fields.",
    };
  }

  try {
    await setPasswordWithToken(typeof token === "string" ? token : "", parsed.data.password);
    return {
      ok: true,
      message: "Your account is ready. The HR portal is coming soon.",
    };
  } catch (error) {
    rethrowControlFlow(error);
    if (error instanceof AccountAccessError) {
      return { ok: false, error: error.message };
    }
    return { ok: false, error: "Something went wrong. Try again." };
  }
}
