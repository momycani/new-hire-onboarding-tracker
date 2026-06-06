import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";
import { db } from "../lib/firebase";
import type { Onboardee } from "../types/onboarding";
import { checklistProgress } from "../utils/checklistProgress";
import { isDueSoon, isOverdue } from "../utils/deadlineUtils";
import ProgressBar from "../components/ProgressBar";



function CoordinatorDashboard() {
  const [onboardees, setOnboardees] = useState<Onboardee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOnboardees() {
      try {
        const snapshot = await getDocs(collection(db, "onboardees"));

        const data = snapshot.docs.map((document) => ({
          ...document.data(),
          id: document.id,
        })) as Onboardee[];

        setOnboardees(data);
      } catch (err) {
        console.error(err);
        setError("Could not load onboarding records.");
      } finally {
        setLoading(false);
      }
    }

    fetchOnboardees();
  }, []);

  return (
    <main>
      <h1>Coordinator Dashboard</h1>
      <p>Active new hires and onboarding document progress.</p>

      {loading && <p>Loading onboarding records...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <section className="dashboard-list">
          {onboardees.map((onboardee) => {
  const progress = checklistProgress(onboardee.documents);

  const hasDeadlineAlert = onboardee.documents.some(
    (document) =>
      document.status !== "confirmed" &&
      (isOverdue(document.dueDate) || isDueSoon(document.dueDate))
  );

  return (
              <article className="dashboard-card" key={onboardee.id}>
                <div>
                  <h2>{onboardee.name}</h2>
                  <p>{onboardee.role}</p>
                  <p>{onboardee.department}</p>
                  <p>Start date: {onboardee.startDate}</p>
                  {hasDeadlineAlert && (
  <p className="deadline-alert">Deadline attention needed</p>
)}

<div className="status-summary">
  <span>
    Pending:{" "}
    {
      onboardee.documents.filter(
        (document) => document.status === "pending"
      ).length
    }
  </span>

  <span>
    Submitted:{" "}
    {
      onboardee.documents.filter(
        (document) => document.status === "submitted"
      ).length
    }
  </span>

  <span>
    Confirmed:{" "}
    {
      onboardee.documents.filter(
        (document) => document.status === "confirmed"
      ).length
    }
  </span>
</div>
                </div>

                <ProgressBar label="Progress" value={progress} />

                <Link to={`/coordinator/${onboardee.id}`}>
                  View documents
                </Link>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default CoordinatorDashboard;