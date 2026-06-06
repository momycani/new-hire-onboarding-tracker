import { describe, expect, it } from "vitest";
import { checklistProgress } from "./checklistProgress";
import type { DocumentItem } from "../types/onboarding";

describe("checklistProgress", () => {
  it("returns 0 when there are no documents", () => {
    expect(checklistProgress([])).toBe(0);
  });

  it("returns 0 when all documents are pending", () => {
    const documents: DocumentItem[] = [
      {
        id: "doc-001",
        title: "I-9 Employment Eligibility",
        description: "Required form.",
        dueDate: "2026-06-07",
        status: "pending",
      },
      {
        id: "doc-002",
        title: "Direct Deposit Form",
        description: "Payroll setup form.",
        dueDate: "2026-06-08",
        status: "pending",
      },
    ];

    expect(checklistProgress(documents)).toBe(0);
  });

  it("counts submitted and confirmed documents as complete", () => {
    const documents: DocumentItem[] = [
      {
        id: "doc-001",
        title: "I-9 Employment Eligibility",
        description: "Required form.",
        dueDate: "2026-06-07",
        status: "pending",
      },
      {
        id: "doc-002",
        title: "Direct Deposit Form",
        description: "Payroll setup form.",
        dueDate: "2026-06-08",
        status: "submitted",
      },
      {
        id: "doc-003",
        title: "Employee Handbook Acknowledgment",
        description: "Handbook acknowledgment.",
        dueDate: "2026-06-09",
        status: "confirmed",
      },
    ];

    expect(checklistProgress(documents)).toBe(67);
  });
});