import dynamic from 'next/dynamic';

// Correct: Dynamic Imports for Heavy Components (2.4)
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading heavy component...</p>,
  ssr: false, // assuming it's a client-only heavy component
});

export function DynamicImportsForHeavyComponentsCorrect() {
  return (
    <div>
      <h2>Dynamic Import Example</h2>
      <HeavyComponent />
    </div>
  );
}