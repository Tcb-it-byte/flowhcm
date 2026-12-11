import {
  employeeProfileEmployment,
  employeeProfilePersonal,
} from "@/data/employee-profile";

export const editProfileDefaults = {
  phone: employeeProfilePersonal.phone,
  personalEmail: employeeProfilePersonal.personalEmail,
  address: employeeProfilePersonal.address,
  emergencyContact: "Ali Khan · +92 301 0000000",
  photoLabel: "Choose a new photo",
} as const;

export const editProfileReadOnly = [
  {
    label: "Employee ID",
    value: employeeProfileEmployment.employeeId,
  },
  {
    label: "Designation, department",
    value: `${employeeProfileEmployment.designation} · ${employeeProfileEmployment.department}`,
  },
  {
    label: "Joining date, status",
    value: `${employeeProfileEmployment.joiningDate} · ${employeeProfileEmployment.employmentStatus}`,
  },
  {
    label: "Attendance method",
    value: employeeProfileEmployment.attendanceMethod,
  },
] as const;
