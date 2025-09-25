import React, { useState } from 'react';

export default function GenerateReportForm() {
  const [sessionId, setSessionId] = useState('');
  const [result, setResult] = useState(null);

  async function submit() {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/generate-report', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token || ''}`
      },
      body: JSON.stringify({ session_id: sessionId })
    });
    const data = await res.json();
    setResult(data);
  }

  return (
    <div style={{ marginTop: 16 }}>
      <h2>Generate Report</h2>
      <input placeholder="session_001" value={sessionId} onChange={e=>setSessionId(e.target.value)} />
      <button onClick={submit}>Generate</button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
