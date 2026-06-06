export type OnboardingStatus = "pending" | "submitted" | "confirmed";

export type UserRole = "coordinator" | "newHire";

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: OnboardingStatus;
  note?: string;
  updatedAt?: string;
}

export interface Onboardee {
  id: string;
  name: string;
  email: string;
  department: string;
  startDate: string;
  role: string;
  documents: DocumentItem[];
}

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
  onboardeeId?: string;
}

export interface AuditLogEntry {
  id: string;
  onboardeeId: string;
  documentId: string;
  documentTitle: string;
  previousStatus: OnboardingStatus;
  newStatus: OnboardingStatus;
  changedBy: string;
  changedAt: string;
}