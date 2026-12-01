import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConfService } from '../../services/conf-service';

@Component({
  selector: 'app-conference-details',
  imports: [NgClass, UpperCasePipe, DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  private route = inject(ActivatedRoute);
  private service = inject(ConfService);

  // On lit le paramètre :id de l'URL (ex : /conferences/2 -> id = 2)
  id = Number(this.route.snapshot.paramMap.get('id'));

  // On récupère la conférence correspondante depuis le service
  conference: Conference | undefined = this.service.getConferenceById(this.id);

  placesRestantes(c: Conference): number {
    return this.service.remainingPlaces(c);
  }

  // Taux de remplissage en %
  tauxRemplissage(c: Conference): number {
    return Math.round((c.nbParticipants / c.maxParticipants) * 100);
  }

  statut(c: Conference): string {
    const places = this.placesRestantes(c);
    if (places === 0) return 'Complet';
    if (places < 10) return 'Presque complet';
    return 'Places disponibles';
  }

  statutClass(c: Conference): string {
    const places = this.placesRestantes(c);
    if (places === 0) return 'full';
    if (places < 10) return 'low';
    return 'available';
  }

  inscrire(c: Conference) {
    this.service.register(c);
  }
}
