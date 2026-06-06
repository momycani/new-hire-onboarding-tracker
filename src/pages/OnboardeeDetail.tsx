import { useEffect, useState } from "react";
import { addDoc, collection, doc, getDoc, updateDoc } from "firebase/firestore";
import { Link, useParams } from "react-router-dom";
import { db } from "../lib/firebase";
import type { DocumentItem, Onboardee } from "../types/onboarding";
import StatusBadge from "../components/StatusBadge";


function OnboardeeDetail() {
  const { id } = useParams();
  const [onboardee, setOnboardee] = useState<Onboardee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOnboardee() {
      if (!id) return;

      try {
        const documentRef = doc(db, "onboardees", id);
        const snapshot = await getDoc(documentRef);

        if (!snapshot.exists()) {
          setError("Onboardee record not found.");
          return;
        }

        setOnboardee({
          ...snapshot.data(),
          id: snapshot.id,
        } as Onboardee);
      } catch (err) {
        console.error(err);
        setError("Could not load onboardee details.");
      } finally {
        setLoading(false);
      }
    }

    fetchOnboardee();
  }, [id]);

  async function handleMarkConfirmed(documentId: string) {
    if (!onboardee || !id) return;

    const selectedDocument = onboardee.documents.find(
  (document) => document.id === documentId
);

if (!selectedDocument) return;

    const updatedDocuments: DocumentItem[] = onboardee.documents.map((document) =>
      document.id === documentId
        ? {
            ...document,
            status: "confirmed",
            updatedAt: new Date().toISOString(),
          }
        : document
    );

    try {
      const documentRef = doc(db, "onboardees", id);

      await updateDoc(documentRef, {
        documents: updatedDocuments,
      });

      await addDoc(collection(db, "auditLogs"), {
  onboardeeId: onboardee.id,
  documentId: selectedDocument.id,
  documentTitle: selectedDocument.title,
  previousStatus: selectedDocument.status,
  newStatus: "confirmed",
  changedBy: "coordinator@test.com",
  changedAt: new Date().toISOString(),
});

      setOnboardee({
        ...onboardee,
        documents: updatedDocuments,
      });
    } catch (err) {
      console.error(err);
      alert("Could not update document status.");
    }
  }

  return (
    <main>
      <Link to="/coordinator">← Back to dashboard</Link>

      {loading && <p>Loading onboardee details...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && onboardee && (
        <>
          <h1>{onboardee.name}</h1>
          <p>{onboardee.role}</p>
          <p>{onboardee.department}</p>
          <p>Start date: {onboardee.startDate}</p>

          <section className="document-list">
            {onboardee.documents.map((document) => (
              <article className="document-card" key={document.id}>
                <div>
                  <h2>{document.title}</h2>
                  <p>{document.description}</p>
                  <p>Due: {document.dueDate}</p>
                  <p>Status: <StatusBadge status={document.status} /></p>

                  {document.note && <p>Note: {document.note}</p>}
                </div>

                {document.status === "confirmed" ? (
  <button className="confirmed-button" disabled>
    Confirmed
  </button>
) : (
  <button onClick={() => handleMarkConfirmed(document.id)}>
    Mark as received
  </button>
)}
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default OnboardeeDetail;