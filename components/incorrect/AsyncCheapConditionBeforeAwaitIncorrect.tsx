// Incorrect: Check async flag before cheap condition (violates rule 1.1)
import { useState } from 'react';

// Mock async function
const getFlag = () => new Promise(resolve => setTimeout(() => resolve(true), 1000));

export function AsyncCheapConditionBeforeAwaitIncorrect() {
  const [someCondition, setSomeCondition] = useState(false);
  const [data, setData] = useState(null);

  const handleClick = async () => {
    // Incorrect: await the flag first, even if someCondition is false
    const someFlag = await getFlag();
    if (someFlag && someCondition) {
      setData('Both true');
    } else {
      setData('Either flag false or condition false');
    }
  };

  return (
    <div>
      <button onClick={handleClick}>Check Flag (Incorrect)</button>
      <p>{data}</p>
    </div>
  );
}