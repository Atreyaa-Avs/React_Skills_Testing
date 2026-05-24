// Incorrect: Define Component Inside Component (rule 5.4)
import { useState } from 'react';

export function DefineComponentInsideComponentIncorrect() {
  const [user, setUser] = useState({ name: 'John', age: 30 });

  // Incorrect: Defining a component inside another component
  // This causes the Avatar and Stats components to be recreated on every render,
  // leading to unnecessary remounts and loss of state.
  const Avatar = () => (
    <img
      src="https://example.com/avatar.jpg"
      alt={user.name}
      className="avatar"
    />
  );

  const Stats = () => (
    <div>
      <span>{user.name}</span>
      <span>{user.age}</span>
    </div>
  );

  return (
    <div>
      <Avatar />
      <Stats />
      <button onClick={() => setUser({ name: 'Jane', age: 25 })}>
        Change User
      </button>
    </div>
  );
}