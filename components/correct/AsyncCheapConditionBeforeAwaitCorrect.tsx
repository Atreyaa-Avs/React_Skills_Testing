import { useState } from 'react';

// Correct: Check cheap condition before async flag
export function AsyncCheapConditionBeforeAwaitCorrect() {
  const [someCondition, setSomeCondition] = useState(false);
  const [data, setData] = useState<string | null>(null);

  const handleClick = async () => {
    // Correct: Check cheap condition first
    if (someCondition) {
      const flag = await getFlag(); // Only called if someCondition is true
      if (flag) {
        setData('Flag is true');
      } else {
        setData('Flag is false');
      }
    } else {
      setData('Condition failed, skipping async call');
    }
  };

  // Mock async function
  const getFlag = () => new Promise(resolve => setTimeout(() => resolve(true), 1000));

  return (
    <div>
      <button onClick={handleClick}>Check Flag</button>
      <p>{data}</p>
    </div>
  );
}