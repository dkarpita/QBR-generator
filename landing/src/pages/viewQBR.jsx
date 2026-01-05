import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SUPABASE_URL = "https://vdennuhpersgjiebzosp.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkZW5udWhwZXJzZ2ppZWJ6b3NwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MTA2MDcsImV4cCI6MjA4MzA4NjYwN30.tFhE1eCKvoKrXBqh4Riklya-uH62gybQcOTqxmGyhwg";

export default function ViewQBR() {
  const { accountId } = useParams();

  const [qbr, setQbr] = useState(null);
  const [actions, setActions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ⏳ Give n8n time to finish
    const timer = setTimeout(async () => {
      try {
        // Fetch latest QBR
        const qbrRes = await fetch(
          `${SUPABASE_URL}/rest/v1/qbr_runs?account_id=eq.${accountId}&order=generated_at.desc&limit=1`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );

        const qbrData = await qbrRes.json();
        const latestQbr = qbrData[0];
        setQbr(latestQbr);

        // Fetch actions
        if (latestQbr?.id) {
          const actionsRes = await fetch(
            `${SUPABASE_URL}/rest/v1/actions?qbr_id=eq.${latestQbr.id}`,
            {
              headers: {
                apikey: SUPABASE_KEY,
                Authorization: `Bearer ${SUPABASE_KEY}`,
              },
            }
          );

          const actionsData = await actionsRes.json();
          setActions(Array.isArray(actionsData) ? actionsData : []);
        }
      } catch (err) {
        console.error("Failed to load QBR data", err);
      } finally {
        setLoading(false);
      }
    }, 3000); // ⏱️ 3 seconds delay

    return () => clearTimeout(timer);
  }, [accountId]);

  // 🔄 LOADER VIEW
  if (loading) {
    return (
      <div className="container">
        <div className="loader"></div>
        <div className="loader-text">Generating QBR…</div>
      </div>
    );
  }

  if (!qbr) {
    return <div className="container">No QBR found.</div>;
  }

  return (
    <div className="container">
      <h1>QBR Summary</h1>

      <div className="card">
        <h3>Account Summary</h3>
        <p>{qbr.output.account_summary.claim}</p>
        {qbr.output.account_summary.evidence_ids.map((id) => (
          <span key={id} className="badge">
            {id}
          </span>
        ))}
      </div>
      {qbr.output.renewal_plan && (
        <div className="card">
          <h3>Renewal Plan</h3>

          <p>
            <strong>Outlook:</strong> {qbr.output.renewal_plan.outlook}
          </p>
          <p>{qbr.output.renewal_plan.summary}</p>

          {qbr.output.renewal_plan.evidence_ids.map((id) => (
            <span key={id} className="badge">
              {id}
            </span>
          ))}
        </div>
      )}
      {qbr.output.product_updates && (
        <div className="card">
          <h3>Product Updates</h3>

          {qbr.output.product_updates.length === 0 ? (
            <p style={{ opacity: 0.6 }}>No recent product updates.</p>
          ) : (
            qbr.output.product_updates.map((update, idx) => (
              <div key={idx}>
                <p>{update.note || update.summary}</p>
                {update.evidence_ids.map((id) => (
                  <span key={id} className="badge">
                    {id}
                  </span>
                ))}
              </div>
            ))
          )}
        </div>
      )}
      {qbr.output.risks && (
        <div className="card">
          <h3>Risks</h3>

          {qbr.output.risks.length === 0 ? (
            <p style={{ opacity: 0.6 }}>No material risks detected.</p>
          ) : (
            qbr.output.risks.map((risk, idx) => (
              <div key={idx}>
                <p>{risk.claim}</p>
                {risk.evidence_ids.map((id) => (
                  <span key={id} className="badge">
                    {id}
                  </span>
                ))}
              </div>
            ))
          )}
        </div>
      )}

      <div className="card">
        <h3>Actions</h3>

        {actions.length === 0 && (
          <p style={{ opacity: 0.7 }}>No actions generated yet.</p>
        )}

        {actions.map((action) => (
          <div key={action.id} style={{ marginBottom: "12px" }}>
            <p>{action.description}</p>
            {action.linked_evidence_ids.map((eid) => (
              <span key={eid} className="badge">
                {eid}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
