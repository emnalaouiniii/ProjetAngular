import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

// Service : centralise les données et la logique des conférences.
// providedIn: 'root' => une seule instance partagée par toute l'application.
@Injectable({
  providedIn: 'root',
})
export class ConfService {
  private conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21 : signals, zoneless et contrôle de flux natif.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la gestion d’état réactive avec les signals.',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
    {
      // Conférence passée : elle ne doit PAS apparaître (filtre « à venir »)
      id: 4,
      title: 'TypeScript Day',
      description: 'Édition 2025, déjà terminée.',
      date: new Date(2025, 4, 10),
      place: 'Monastir',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ];

  // Toutes les conférences
  getConferences(): Conference[] {
    return this.conferences;
  }

  getConferenceslength(): number {
    return this.conferences.length;
  }

  // Une conférence par son id
  getConferenceById(id: number): Conference | undefined {
    return this.conferences.find((c) => c.id === id);
  }

  // Conférences à venir, filtrées par titre
  getUpcomingConferences(searchTerm = ''): Conference[] {
    const now = new Date();
    return this.conferences.filter(
      (c) =>
        c.date > now &&
        c.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  // Inscription : +1 participant s'il reste des places
  register(c: Conference): boolean {
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
      return true;
    }
    return false;
  }
}
