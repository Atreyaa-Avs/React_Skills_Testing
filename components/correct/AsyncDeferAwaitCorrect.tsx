// Correct: Defer await until needed (rule 1.2)
import { useState } from 'react';

// Mock functions
const fetchUserData = (userId) => new Promise(resolve => setTimeout(() => resolve({ id: userId, name: 'John' }), 1000));
const processUserData = (userData) => new Promise(resolve => setTimeout(() => resolve(`Processed: ${userData.name}`), 500));

export function AsyncDeferAwaitCorrect() {
  const [userId, setUserId] = useState('123');
  const [skipProcessing, setSkipProcessing] = useState(false);
  const [result, setResult] = useState(null);

  const handleRequest = async () => {
    // Correct: only fetch when needed
    if (skipProcessing) {
      setResult({ skipped: true });
      return;
    }
    
    // Fetch only when needed
    const userData = await fetchUserData(userId);
    const processed = await processUserData(userData);
    setResult(processed);
  };

  return (
    <div>
      <input 
        value={userId} 
        onChange={(e) => setUserId(e.target.value)} 
        placeholder="User ID"
      />
      <label>
        <input 
          type="checkbox" 
          checked={skipProcessing} 
          onChange={(e) => setSkipProcessing(e.target.checked)} 
        />
        Skip processing
      </label>
      <button onClick={handleRequest}>Handle Request</button>
      <div>{result ? JSON.stringify(result) : 'No result'}</div>
    </div>
  );
}