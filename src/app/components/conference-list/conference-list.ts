import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { Router } from '@angular/router';
import { ConfService } from '../../services/conf-service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  // Injection du service (équivalent : constructor(private confService: ConfService) {})
  private confService = inject(ConfService);
  private router = inject(Router);

  // Two-way data binding avec l'input de recherche
  searchTerm = '';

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

  // Clic sur une carte : navigation vers /conferences/:id
  showDetails(c: Conference) {
    this.router.navigate(['/conferences', c.id]);
  }

  // Clic sur "S'inscrire" : le service ajoute +1 participant
  register(c: Conference, event: Event) {
    event.stopPropagation(); // ne pas déclencher le clic de la carte
    this.confService.register(c);
  }
}
