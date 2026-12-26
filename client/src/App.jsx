import { useState } from 'react';

export default function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function analyze(e) {
    e.preventDefault();
    setBusy(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/analyze', { method: 'POST', body: new FormData(e.target) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Could not reach the server.');
    }
    setBusy(false);
  }

  return (
    <main>
      <h1>Check your resume against a job</h1>
      <form onSubmit={analyze}>
        <label>Resume (PDF, up to 5 MB)<input type="file" name="resume" accept="application/pdf" required /></label>
        <label>Job description<textarea name="job" rows="9" required /></label>
        <button disabled={busy}>{busy ? 'Analyzing…' : 'Analyze resume'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {result && (
        <>
          <section className="matched">
            <h2>Skills you show</h2>
            <ul>{result.matched.map((m, i) => <li key={i}><b>{m.skill}</b><q>{m.evidence}</q></li>)}</ul>
          </section>
          <section className="missing">
            <h2>Skills not found</h2>
            <ul>{result.missing.map((m, i) => <li key={i}><b>{m.skill}</b><span>{m.why}</span></li>)}</ul>
          </section>
          <section>
            <h2>Suggested changes</h2>
            <ul>{result.suggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </section>
        </>
      )}
    </main>
  );
}
