'use client';

import type { Region } from '@/lib/types';
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from 'react';

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export const RegionProvider = ({ children }: { children: ReactNode }) => {
  const [region, setRegionState] = useState<Region>('IN');

  useEffect(() => {
    const storedRegion = localStorage.getItem('justtawk-region') as Region | null;
    if (storedRegion && (storedRegion === 'IN' || storedRegion === 'AE')) {
      setRegionState(storedRegion);
    }
  }, []);

  const setRegion = (newRegion: Region) => {
    localStorage.setItem('justtawk-region', newRegion);
    setRegionState(newRegion);
  };

  return (
    <RegionContext.Provider value={{ region, setRegion }}>
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = (): RegionContextType => {
  const context = useContext(RegionContext);
  if (context === undefined) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
};
