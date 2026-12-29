import { Component, computed, inject, signal } from '@angular/core';
import { EVENTS } from '../../data/events.data';
import { EventCategory } from '../../models/event';
import { FavoritesService } from '../../services/favorites.service';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  readonly events = signal(EVENTS);
  readonly selectedCategory = signal<EventCategory | 'Tous'>('Tous');
  readonly categories: EventCategory[] = [
    'Atelier',
    'Conférence',
    'Rencontre',
    'Compétition',
    'Sport',
  ];
  readonly visibleEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  private readonly favorites = inject(FavoritesService);
  readonly favoriteCount = computed(() => this.favorites.favoriteIds().length);

  selectCategory(category: EventCategory | 'Tous'): void {
    this.selectedCategory.set(category);
  }

  isFavorite(eventId: number): boolean {
    return this.favorites.isFavorite(eventId);
  }

  toggleFavorite(eventId: number): void {
    this.favorites.toggle(eventId);
  }
}
