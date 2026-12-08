import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConfService } from '../../services/conf-service';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, RouterOutlet, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // Injection du service (équivalent : constructor(private confService: ConfService) {})
  private confService = inject(ConfService);
  private router = inject(Router);

  // Two-way data binding avec l'input de recherche
  searchTerm = '';

  // Conférence cliquée : envoyée au composant enfant ConferenceDetails
  selectedConference: Conference | null = null;

  // Toutes les conférences viennent du service
  get conferences(): Conference[] {
    return this.confService.getConferences();
  }

  // Conférences à venir, filtrées par le titre tapé
  get upcomingConferences(): Conference[] {
    return this.confService.getUpcomingConferences(this.searchTerm);
  }

  remainingPlaces(c: Conference): number {
    return this.confService.remainingPlaces(c);
  }

  // Classe du bouton : vert / orange / rouge
  getButtonClass(c: Conference): string {
    const places = this.remainingPlaces(c);
    if (places === 0) return 'btn-full';
    if (places < 10) return 'btn-low';
    return 'btn-available';
  }

  // Clic sur une carte : affiche ses détails en bas de la liste
  showDetails(c: Conference) {
    this.selectedConference = c;
  }

  // Clic sur "S'inscrire" : +1 participant puis redirection automatique
  // vers la page de confirmation /inscription/:id/:title
  register(c: Conference, event: Event) {
    event.stopPropagation(); // ne pas déclencher le clic de la carte
    if (this.confService.register(c)) {
      this.router.navigate(['/inscription', c.id, c.title]);
    }
  }
}
