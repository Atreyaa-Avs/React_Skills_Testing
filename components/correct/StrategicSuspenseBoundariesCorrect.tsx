// Correct: Strategic Suspense Boundaries (1.6)
import { Suspense } from 'react';

// Mock component that fetches data
async function DataDisplay() {
  // Simulate data fetching
  const data = await new Promise(resolve => 
    setTimeout(() => resolve({ content: 'Data loaded' }), 1000)
  );
  return <div>{data.content}</div>;
}

// Mock skeleton component
const Skeleton = () => <div>Loading...</div>;

export function StrategicSuspenseBoundariesCorrect() {
  return (
    <div>
      <div>Sidebar</div>
      <div>Header</div>
      <div>
        {/* Correct: Suspense boundary allows wrapper to show immediately */}
        <Suspense fallback={<Skeleton />}>
          <DataDisplay />
        </Suspense>
      </div>
      <div>Footer</div>
    </div>
  );
}