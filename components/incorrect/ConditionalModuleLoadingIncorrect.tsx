// Incorrect: Conditional Module Loading (2.2) - loads module regardless of enabled state
import { useState, useEffect } from 'react';

export function ConditionalModuleLoadingIncorrect() {
  const [enabled, setEnabled] = useState(false);
  const [frames, setFrames] = useState(null);

  useEffect(() => {
    // Incorrect: loads module even if enabled is false
    // In real code: this would be import('./animation-frames.js')
    // For demo, we simulate with a timeout that always runs
    const timer = setTimeout(() => {
      setFrames([{ id: 1, data: 'frame1' }, { id: 2, data: 'frame2' }]);
    }, 1000);
    return () => clearTimeout(timer);
  }, []); // Missing enabled in dependency array - runs on every render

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