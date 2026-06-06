import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Onboardee } from "../types/onboarding";
import { checklistProgress } from "../utils/checklistProgress";
import StatusBadge from "../components/StatusBadge";
import ProgressBar from "../components/ProgressBar";
import { auth } from "../lib/firebase";

function NewHireChecklist() {
  const [onboardee, setOnboardee] = useState<Onboardee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const currentUserEmail = auth.currentUser?.email;

if (!currentUserEmail) {
  setError("You must be logged in to view your checklist.");
  setLoading(false);
  return;
}

const checklistQuery = query(
  collection(db, "onboardees"),
  where("email", "==", currentUserEmail)
);

const unsubscribe = onSnapshot(
  checklistQuery,
  (snapshot) => {
    if (snapshot.empty) {
      setError("New hire checklist not found.");
      setLoading(false);
      return;
    }

    const document = snapshot.docs[0];

    setOnboardee({
      ...document.data(),
      id: document.id,
    } as Onboardee);

    setLoading(false);
  },
      (err) => {
        console.error(err);
        setError("Could not load checklist.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <main>
        <p>Loading checklist...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <p>{error}</p>
      </main>
    );
  }

  if (!onboardee) {
    return null;
  }

  const progress = checklistProgress(onboardee.documents);
  const isComplete = progress === 100;

  return (
    <main>
      <h1>Welcome, {onboardee.name}</h1>
      <p>{onboardee.role}</p>
      <p>Start date: {onboardee.startDate}</p>

      <section className="checklist-progress">
  <ProgressBar label="Onboarding Progress" value={progress} />

  {isComplete && (
    <p className="completion-message">
      All onboarding documents have been completed.
    </p>
  )}
</section>

      <section className="document-list">
        {onboardee.documents.map((document) => (
          <article className="document-card" key={document.id}>
            <div>
              <h2>{document.title}</h2>
              <p>{document.description}</p>
              <p>Due: {document.dueDate}</p>
              <p>Status: <StatusBadge status={document.status} /></p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default NewHireChecklist;