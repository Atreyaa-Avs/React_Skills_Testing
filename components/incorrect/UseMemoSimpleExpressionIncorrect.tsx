// Incorrect: Do not wrap a simple expression with a primitive result type in useMemo (rule 5.3)
import { useState, useMemo } from 'react';

export function UseMemoSimpleExpressionIncorrect() {
  const [count, setCount] = useState(0);
  const [flag, setFlag] = useState(false);

  // Incorrect: wrapping a simple expression (count > 0) in useMemo
  const isPositive = useMemo(() => {
    return count > 0;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setFlag(!flag)}>Toggle Flag (causes rerun of useMemo? no, but count didn't change)</button>
      <p>Is positive: {isPositive.toString()}</p>
    </div>
  );
}