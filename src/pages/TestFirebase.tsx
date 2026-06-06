import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Onboardee } from "../types/onboarding";

function TestFirebase() {
  const [onboardees, setOnboardees] = useState<Onboardee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOnboardees() {
      try {
        const snapshot = await getDocs(collection(db, "onboardees"));

        const data = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        })) as Onboardee[];

        setOnboardees(data);
      } catch (err) {
        console.error(err);
        setError("Could not load Firestore data.");
      } finally {
        setLoading(false);
      }
    }

    fetchOnboardees();
  }, []);

  return (
    <main>
      <h1>Test Firebase Read</h1>

      {loading && <p>Loading onboardees...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <ul>
          {onboardees.map((onboardee) => (
            <li key={onboardee.id}>
              {onboardee.name} — {onboardee.department}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default TestFirebase;