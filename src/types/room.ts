export interface Room {
  id: string;
  bungalowId: string;
  bungalowName: string;
  bungalowDescription: string;
  bungalowImages: string[];
  roomName: string;
  roomImages: string[];
  bedType: string;
  category: string;
  features: string[];
  maxGuests: number;
  pricePerNight: number;
  totalUnits: number;
  view: string;
  ratingSum: number;
  ratingCount: number;
  ratingAvg: number;
  isActive: boolean;
  sortOrder: number;
}

export type GetRoomsResponse = Room[];
