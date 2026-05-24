// Incorrect: Defer await until needed (rule 1.2) - fetches userData even when skipProcessing is true
import { useState } from 'react';

// Mock functions
const fetchUserData = (userId) => new Promise(resolve => setTimeout(() => resolve({ id: userId, name: 'John' }), 1000));
const processUserData = (userData) => new Promise(resolve => setTimeout(() => resolve(`Processed: ${userData.name}`), 500));

export function AsyncDeferAwaitIncorrect() {
  const [userId, setUserId] = useState('123');
  const [skipProcessing, setSkipProcessing] = useState(false);
  const [result, setResult] = useState(null);

  const handleRequest = async () => {
    // Incorrect: always fetches userData, even if skipProcessing is true
    const userData = await fetchUserData(userId);
    
    if (skipProcessing) {
      setResult({ skipped: true });
      return;
    }
    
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