export interface PhotoItem {
  id: string;
  filename: string;
  url: string;
  isSelected: boolean;
  note?: string;
}

export interface Gallery {
  id: string;
  eventName: string;
  clientName: string;
  status: 'pending' | 'editing' | 'finished';
  maxSelection: number;
  photos: PhotoItem[];
}