// Incorrect: Prevent Waterfall Chains in API Routes (rule 1.4)
// This is an example of an API route handler that creates a waterfall.
// Note: We are creating a component for illustration, but note that API routes are in `app/api/.../route.ts`.
// However, for the purpose of this task, we'll create a component that mimics the incorrect pattern in a Server Component.

import { useState } from 'react';

// Mock async functions
const auth = () => new Promise(resolve => setTimeout(() => resolve({ user: { id: 1 } }), 100));
const fetchConfig = () => new Promise(resolve => setTimeout(() => resolve({ theme: 'dark' }), 100));
const fetchData = (userId) => new Promise(resolve => setTimeout(() => resolve({ id: userId, data: 'some data' }), 100));

export function AsyncApiRoutesWaterfallIncorrect() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    try {
      // Incorrect: Each await waits for the previous to finish, creating a waterfall
      const session = await auth(); // Waits for auth
      const config = await fetchConfig(); // Waits for config after auth finishes
      const data = await fetchData(session.user.id); // Waits for data after config finishes
      setResult({ session, config, data });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleFetch} disabled={loading}>
        {loading ? 'Fetching...' : 'Fetch Data (Waterfall)'}
      </button>
      {result && (
        <div>
          <h2>Result:</h2>
          <p>Session: {JSON.stringify(result.session)}</p>
          <p>Config: {JSON.stringify(result.config)}</p>
          <p>Data: {JSON.stringify(result.data)}</p>
        </div>
      )}
    </div>
  );
}