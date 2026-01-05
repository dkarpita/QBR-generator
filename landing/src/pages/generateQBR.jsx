import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SUPABASE_URL = "https://vdennuhpersgjiebzosp.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkZW5udWhwZXJzZ2ppZWJ6b3NwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc1MTA2MDcsImV4cCI6MjA4MzA4NjYwN30.tFhE1eCKvoKrXBqh4Riklya-uH62gybQcOTqxmGyhwg";
const BACKEND_API = "http://localhost:4000/api/generate-qbr";

export default function GenerateQBR() {
  const [accounts, setAccounts] = useState([]);
  const [accountId, setAccountId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${SUPABASE_URL}/rest/v1/accounts`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    })
      .then((res) => res.json())
      .then(setAccounts);
  }, []);

  const generateQBR = async () => {
    try {
      await fetch(BACKEND_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ account_id: accountId }),
      });

      navigate(`/qbr/${accountId}`);
    } catch (err) {
      console.error("Failed to generate QBR", err);
    }
  };

  return (
    <div className="container">
      <h1>Account QBR Generator</h1>

      <div className="card">
        <select onChange={(e) => setAccountId(e.target.value)}>
          <option value="">Select account</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        <button disabled={!accountId} onClick={generateQBR}>
          Generate QBR
        </button>
      </div>
    </div>
  );
}
