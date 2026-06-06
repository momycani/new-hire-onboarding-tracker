interface ProgressBarProps {
  label: string;
  value: number;
}

function ProgressBar({ label, value }: ProgressBarProps) {
  return (
    <div className="progress-block">
      <div className="progress-label">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;