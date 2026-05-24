// Correct: Dependency-Based Parallelization (rule 1.3) - using manual chaining
import { useState } from 'react';

// Mock fetch functions
const fetchUser = () => new Promise(resolve => setTimeout(() => resolve({ id: 1, name: 'John' }), 1000));
const fetchConfig = () => new Promise(resolve => setTimeout(() => resolve({ theme: 'dark' }), 800));
const fetchProfile = (userId) => new Promise(resolve => setTimeout(() => resolve({ userId, bio: 'Developer' }), 1200));

export function AsyncDependenciesCorrect() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Start both fetchUser and fetchConfig immediately
      const userPromise = fetchUser();
      const configPromise = fetchConfig();

      // Wait for user to get id, then fetch profile
      const user = await userPromise;
      const config = await configPromise; // config runs in parallel with user and profile fetch
      const profile = await fetchProfile(user.id);

      setData({ user, config, profile });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={fetchAllData} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch User, Config, and Profile'}
      </button>
      {data && (
        <div>
          <h2>User:</h2>
          <p>{data.user.name}</p>
          <h2>Config:</h2>
          <p>Theme: {data.config.theme}</p>
          <h2>Profile:</h2>
          <p>Bio: {data.profile.bio}</p>
        </div>
      )}
    </div>
  );
}