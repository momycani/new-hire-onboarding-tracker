import type { OnboardingStatus } from "../types/onboarding";

interface StatusBadgeProps {
  status: OnboardingStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`status-badge status-${status}`}>{status}</span>;
}

export default StatusBadge;