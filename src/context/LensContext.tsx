import React, { createContext, useContext, useState } from 'react';
import type { Lens } from '../data/types';

interface LensContextValue {
  lens: Lens;
  setLens: (lens: Lens) => void;
}

const LensContext = createContext<LensContextValue | undefined>(undefined);

export function LensProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLens] = useState<Lens>('all');

  return (
    <LensContext.Provider value={{ lens, setLens }}>
      {children}
    </LensContext.Provider>
  );
}

export function useLens(): LensContextValue {
  const ctx = useContext(LensContext);
  if (!ctx) {
    throw new Error('useLens must be used within LensProvider');
  }
  return ctx;
}
