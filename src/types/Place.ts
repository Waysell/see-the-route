export interface Place {
  id: number;
  name: string;
  location: string;
  description: string;
  difficulty: string;
  imageUrl: string;
}

export type PlaceFormData = Omit<Place, 'id'>;