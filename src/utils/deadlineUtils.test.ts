import { describe, expect, it } from "vitest";
import { isDueSoon, isOverdue } from "./deadlineUtils";

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

describe("deadlineUtils", () => {
  it("returns true when a date is overdue", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    expect(isOverdue(formatDate(yesterday))).toBe(true);
  });

  it("returns false when a date is today", () => {
    const today = new Date();

    expect(isOverdue(formatDate(today))).toBe(false);
  });

  it("returns false when a date is in the future", () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    expect(isOverdue(formatDate(tomorrow))).toBe(false);
  });

  it("returns true when a date is due within 48 hours", () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    expect(isDueSoon(formatDate(tomorrow))).toBe(true);
  });

  it("returns true when a date is due today", () => {
    const today = new Date();

    expect(isDueSoon(formatDate(today))).toBe(true);
  });

  it("returns false when a date is more than 2 days away", () => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    expect(isDueSoon(formatDate(nextWeek))).toBe(false);
  });
});