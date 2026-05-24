// Correct: Conditional Module Loading (2.2)
import { useState, useEffect } from 'react';

export function ConditionalModuleLoadingCorrect() {
  const [enabled, setEnabled] = useState(false);
  const [frames, setFrames] = useState(null);

  useEffect(() => {
    // Correct: load module only when enabled and not already loaded
    if (enabled && !frames && typeof window !== 'undefined') {
      // Simulate dynamic import
      // In real code: import('./animation-frames.js').then(mod => setFrames(mod.frames))
      // For demo, we'll use a timeout to simulate loading
      const timer = setTimeout(() => {
        setFrames([{ id: 1, data: 'frame1' }, { id: 2, data: 'frame2' }]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [enabled, frames]);

  if (!frames) {
    return (
      <div>
        <button onClick={() => setEnabled(true)}>Enable Animation</button>
        <p>Loading animation frames...</p>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => setEnabled(false)}>Disable Animation</button>
      <div>Animation frames loaded: {frames.length} frames</div>
    </div>
  );
}