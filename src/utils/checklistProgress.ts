import type { DocumentItem } from "../types/onboarding";

export function checklistProgress(documents: DocumentItem[]) {
  if (documents.length === 0) return 0;

  const completedDocuments = documents.filter(
    (document) =>
      document.status === "confirmed" || document.status === "submitted"
  ).length;

  return Math.round((completedDocuments / documents.length) * 100);
}