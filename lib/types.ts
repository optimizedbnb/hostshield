export type Platform = 'Airbnb' | 'VRBO' | 'Booking.com' | 'Other';
export type InspectionType = 'Check-In' | 'Check-Out' | 'Mid-Stay' | 'Maintenance' | 'Deep Clean';
export type DamageSeverity = 'Minor' | 'Moderate' | 'Severe';
export type ConditionRating = 1 | 2 | 3 | 4 | 5;

export interface MediaFile {
  id: string;
  name: string;
  type: 'photo' | 'video';
  dataUrl: string;
  size: number;
  uploadedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  condition: ConditionRating;
  notes: string;
}

export interface Room {
  id: string;
  name: string;
  condition: ConditionRating;
  notes: string;
  inventory: InventoryItem[];
  photos: MediaFile[];
}

export interface Damage {
  id: string;
  title: string;
  description: string;
  severity: DamageSeverity;
  location: string;
  estimatedCost: number;
  photos: MediaFile[];
  reportedAt: string;
}

export interface Inspection {
  id: string;
  propertyName: string;
  propertyAddress: string;
  platform: Platform;
  inspectionType: InspectionType;
  inspectorName: string;
  guestName: string;
  checkInDate: string;
  checkOutDate: string;
  inspectionDate: string;
  overallCondition: ConditionRating;
  notes: string;
  rooms: Room[];
  damages: Damage[];
  photos: MediaFile[];
  createdAt: string;
  updatedAt: string;
}
