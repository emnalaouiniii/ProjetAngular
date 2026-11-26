import { Component } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // Two-way data binding avec l'input de recherche
  searchTerm = '';

  // id de la conférence cliquée (pour afficher ses détails)
  selectedId: number | null = null;

  conferences: Conference[] = [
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

  // Conférences à venir, filtrées par le titre tapé
  get upcomingConferences(): Conference[] {
    const now = new Date();
    return this.conferences.filter(
      (c) =>
        c.date > now &&
        c.title.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  // Classe du bouton : vert / orange / rouge
  getButtonClass(c: Conference): string {
    const places = this.remainingPlaces(c);
    if (places === 0) return 'btn-full';
    if (places < 10) return 'btn-low';
    return 'btn-available';
  }

  // Clic sur une carte : affiche / masque ses détails
  toggleDetails(c: Conference) {
    this.selectedId = this.selectedId === c.id ? null : c.id;
  }

  // Clic sur "S'inscrire" : +1 participant
  register(c: Conference, event: Event) {
    event.stopPropagation(); // ne pas déclencher le clic de la carte
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
    }
  }
}
