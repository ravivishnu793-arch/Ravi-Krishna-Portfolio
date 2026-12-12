import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadData, saveData } from '../utils/storage';

// Holds all of Ravi's portfolio content (profile, about, skills, projects,
// case study, education, experience, certificates, contact). It's seeded
// from src/data/defaultData.js and persisted to this browser's
// localStorage so edits made directly to defaultData.js are the source
// of truth going forward — there's no admin UI in this build.

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data] = useState(() => loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const value = useMemo(() => ({ data }), [data]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within a DataProvider');
  return ctx;
}
