"use server";

import { AccountAccessError } from "@/lib/auth/account-access";
import { rethrowControlFlow } from "@/lib/control-flow";
import { ForbiddenError, LastSuperAdminError } from "@/lib/rbac";
import {
  approveRequest,
  createHr,
  HrError,
  rejectRequest,
  revokeHrSessions,
  saveHrPermissionOverrides,
  sendHrPasswordReset,
  setHrActive,
  unlockHr,
  updateHrEmployment,
} from "@/server/services/hr";

export type HrActionState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  inviteUrl?: string;
};

function formString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function fromError(error: unknown): HrActionState {
  rethrowControlFlow(error);
  if (error instanceof HrError) {
    return { ok: false, error: error.message, fieldErrors: error.fieldErrors };
  }
  if (error instanceof AccountAccessError) {
    return { ok: false, error: error.message };
  }
  if (error instanceof ForbiddenError) {
    return { ok: false, error: "You do not have permission to do that." };
  }
  if (error instanceof LastSuperAdminError) {
    return { ok: false, error: error.message };
  }
  if (process.env.NODE_ENV === "development") {
    console.error(error instanceof Error ? error.message : "HR action failed");
  }
  return { ok: false, error: "Something went wrong. Try again." };
}

export async function createHrAction(
  _prev: HrActionState,
  formData: FormData,
): Promise<HrActionState> {
  try {
    const created = await createHr({
      firstName: formString(formData, "firstName"),
      lastName: formString(formData, "lastName"),
      email: formString(formData, "email"),
      loginEmail: formString(formData, "loginEmail"),
      phone: formString(formData, "phone"),
      departmentId: formString(formData, "departmentId"),
      designationId: formString(formData, "designationId"),
      joinDate: formString(formData, "joinDate"),
      employmentStatus: formString(formData, "employmentStatus") || "Full-time",
    });
    return { ok: true, inviteUrl: created.inviteUrl };
  } catch (error) {
    return fromError(error);
  }
}

export async function updateHrEmploymentAction(
  _prev: HrActionState,
  formData: FormData,
): Promise<HrActionState> {
  try {
    await updateHrEmployment({
      employeeId: formString(formData, "employeeId"),
      phone: formString(formData, "phone"),
      departmentId: formString(formData, "departmentId"),
      designationId: formString(formData, "designationId"),
      joinDate: formString(formData, "joinDate"),
      employmentStatus: formString(formData, "employmentStatus"),
    });
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}

export async function saveHrPermissionsAction(input: {
  employeeId: string;
  groups: Record<string, boolean>;
}): Promise<HrActionState> {
  try {
    await saveHrPermissionOverrides(input);
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}

export async function setHrActiveAction(input: {
  employeeId: string;
  active: boolean;
  confirm?: boolean;
}): Promise<HrActionState> {
  try {
    await setHrActive(input);
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}

export async function unlockHrAction(employeeId: string): Promise<HrActionState> {
  try {
    await unlockHr({ employeeId });
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}

export async function sendHrPasswordResetAction(
  employeeId: string,
): Promise<HrActionState> {
  try {
    const result = await sendHrPasswordReset({ employeeId });
    return { ok: true, inviteUrl: result.inviteUrl };
  } catch (error) {
    return fromError(error);
  }
}

export async function revokeHrSessionsAction(
  employeeId: string,
): Promise<HrActionState> {
  try {
    await revokeHrSessions({ employeeId });
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}

export async function approveHrRequestAction(
  requestId: string,
): Promise<HrActionState> {
  try {
    const result = await approveRequest({ requestId });
    return { ok: true, inviteUrl: result.inviteUrl };
  } catch (error) {
    return fromError(error);
  }
}

export async function rejectHrRequestAction(input: {
  requestId: string;
  reason: string;
}): Promise<HrActionState> {
  try {
    await rejectRequest(input);
    return { ok: true };
  } catch (error) {
    return fromError(error);
  }
}
