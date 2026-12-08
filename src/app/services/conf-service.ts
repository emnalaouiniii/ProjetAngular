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
      // Conférence passée : elle ne doit PAS apparaître dans la liste (filtre « à venir »)
      id: 1,
      title: 'Ancienne Conference',
      description: 'Cette conférence est ancienne et ne doit pas être affichée.',
      date: new Date(2026, 7, 15),
      place: 'Tunis',
      maxParticipants: 80,
      nbParticipants: 76,
    },
    {
      id: 2,
      title: 'Angular 21 Conference',
      description: 'Découvrir les nouveautés d’Angular 21.',
      date: new Date(2026, 11, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 3,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: new Date(2026, 11, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 10,
    },
    {
      id: 4,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2026, 11, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 48,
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
