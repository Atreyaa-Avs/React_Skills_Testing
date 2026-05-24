import { Check, X, Menu } from 'lucide-react';

// Incorrect: Barrel import - loads entire library
export function BarrelImportIncorrect() {
  return (
    <div>
      <Check size={24} />
      <X size={24} />
      <Menu size={24} />
    </div>
  );
}