import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState(null);   // the /health answer
  const [error, setError] = useState(null);     // if the API can't be reached

  useEffect(() => {
    const check = () => {
      fetch(`${import.meta.env.VITE_API_URL}/health`)
        .then(res => res.json())
        .then(data => { setHealth(data); setError(null); })
        .catch(() => { setHealth(null); setError('API unreachable'); });
    };
    check();                                // check right away
    const id = setInterval(check, 10000);   // …then every 10 seconds
    return () => clearInterval(id);         // cleanup when the page closes
  }, []);

  const ok = health?.db === 'up';
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 40 }}>
      <h1>NEXUS HQ</h1>
      <p style={{ fontSize: 24 }}>
        {ok ? '🟢' : '🔴'} API {health ? 'up' : 'down'} · DB {health?.db ?? 'unknown'}
      </p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <small>Checked every 10 s</small>
    </div>
  );
}