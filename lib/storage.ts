import { Inspection } from './types';

const STORAGE_KEY = 'hostshield_inspections';

export function getInspections(): Inspection[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getInspection(id: string): Inspection | null {
  return getInspections().find(i => i.id === id) ?? null;
}

export function saveInspection(inspection: Inspection): void {
  const inspections = getInspections();
  const idx = inspections.findIndex(i => i.id === inspection.id);
  if (idx >= 0) {
    inspections[idx] = inspection;
  } else {
    inspections.unshift(inspection);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inspections));
}

export function deleteInspection(id: string): void {
  const inspections = getInspections().filter(i => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inspections));
}

export function getStorageUsedMB(): number {
  if (typeof window === 'undefined') return 0;
  const raw = localStorage.getItem(STORAGE_KEY) ?? '';
  return (new Blob([raw]).size / 1024 / 1024);
}
