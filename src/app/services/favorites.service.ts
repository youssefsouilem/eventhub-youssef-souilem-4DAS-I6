import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  readonly favoriteIds = signal<number[]>([]);

  isFavorite(eventId: number): boolean {
    return this.favoriteIds().includes(eventId);
  }

  toggle(eventId: number): void {
    this.favoriteIds.update((ids) =>
      ids.includes(eventId) ? ids.filter((id) => id !== eventId) : [...ids, eventId],
    );
  }
}
