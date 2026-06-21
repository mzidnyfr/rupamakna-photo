export interface PrintQuota {
  size: string;
  quota: number;
  selected: number;
}

export interface PhotoItem {
  id: string;
  filename: string;
  url: string;
  thumbnailUrl?: string;
  isSelected: boolean;
  isPrintSelected?: boolean;
  printSize?: string;
  note?: string;
}

export interface Gallery {
  id: string;
  eventName: string;
  clientName: string;
  status: 'pending' | 'editing' | 'finished';
  maxSelection: number;
  password?: string;
  expiresAt?: string;
  printConfig?: PrintQuota[];
  photos: PhotoItem[];
  createdAt: string;
}