// Correct: Calculate Derived State During Rendering (rule 5.1)
import { useState } from 'react';

export function CalculateDerivedStateDuringRenderingCorrect() {
  const [firstName, setFirstName] = useState('John');
  const [lastName, setLastName] = useState('Doe');

  // Correct: derive fullName during render
  const fullName = firstName + ' ' + lastName;

  return (
    <div>
      <input 
        value={firstName} 
        onChange={(e) => setFirstName(e.target.value)} 
        placeholder="First name"
      />
      <input 
        value={lastName} 
        onChange={(e) => setLastName(e.target.value)} 
        placeholder="Last name"
      />
      <p>Full name: {fullName}</p>
    </div>
  );
}