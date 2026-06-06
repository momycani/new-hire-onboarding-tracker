import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { AuditLogEntry } from "../types/onboarding";

function AuditLog() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAuditLogs() {
      try {
        const logsQuery = query(
          collection(db, "auditLogs"),
          orderBy("changedAt", "desc")
        );

        const snapshot = await getDocs(logsQuery);

        const data = snapshot.docs.map((document) => ({
          ...document.data(),
          id: document.id,
        })) as AuditLogEntry[];

        setLogs(data);
      } catch (err) {
        console.error(err);
        setError("Could not load audit log.");
      } finally {
        setLoading(false);
      }
    }

    fetchAuditLogs();
  }, []);

  return (
    <main>
      <h1>Audit Log</h1>
      <p>Timestamped record of onboarding document status changes.</p>

      {loading && <p>Loading audit log...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && logs.length === 0 && (
        <p>No audit log entries yet.</p>
      )}

      {!loading && !error && logs.length > 0 && (
        <section className="audit-list">
          {logs.map((log) => (
            <article className="audit-card" key={log.id}>
              <h2>{log.documentTitle}</h2>
              <p>Onboardee ID: {log.onboardeeId}</p>
              <p>
                Status changed from {log.previousStatus} to {log.newStatus}
              </p>
              <p>Changed by: {log.changedBy}</p>
              <p>Changed at: {new Date(log.changedAt).toLocaleString()}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default AuditLog;