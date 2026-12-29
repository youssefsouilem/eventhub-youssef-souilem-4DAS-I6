export type EventCategory = 'Atelier' | 'Conférence' | 'Rencontre' | 'Compétition' | 'Sport';

export interface EventItem {
  id: number;
  title: string;
  category: EventCategory;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}
