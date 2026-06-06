import type { Onboardee } from "../types/onboarding";

export const seedOnboardees: Onboardee[] = [
  {
    id: "newhire-001",
    name: "Jordan Smith",
    email: "newhire@test.com",
    department: "Operations",
    startDate: "2026-06-15",
    role: "Operations Coordinator",
    documents: [
      {
        id: "doc-001",
        title: "I-9 Employment Eligibility",
        description: "Required employment eligibility verification form.",
        dueDate: "2026-06-07",
        status: "pending",
        note: "",
      },
      {
        id: "doc-002",
        title: "Direct Deposit Form",
        description: "Payroll setup form for direct deposit.",
        dueDate: "2026-06-18",
        status: "pending",
        note: "",
      },
      {
        id: "doc-003",
        title: "Employee Handbook Acknowledgment",
        description:
          "Acknowledgment that the employee received and reviewed the handbook.",
        dueDate: "2026-06-19",
        status: "submitted",
        note: "",
      },
    ],
  },
  {
    id: "newhire-002",
    name: "Avery Johnson",
    email: "avery@test.com",
    department: "Human Resources",
    startDate: "2026-06-20",
    role: "HR Assistant",
    documents: [
      {
        id: "doc-001",
        title: "I-9 Employment Eligibility",
        description: "Required employment eligibility verification form.",
        dueDate: "2026-06-21",
        status: "pending",
        note: "",
      },
      {
        id: "doc-002",
        title: "Tax Withholding Form",
        description: "Payroll tax withholding setup.",
        dueDate: "2026-06-22",
        status: "confirmed",
        note: "Received and verified.",
      },
      {
        id: "doc-003",
        title: "Benefits Enrollment Form",
        description: "Initial benefits election documentation.",
        dueDate: "2026-06-23",
        status: "pending",
        note: "",
      },
    ],
  },
];