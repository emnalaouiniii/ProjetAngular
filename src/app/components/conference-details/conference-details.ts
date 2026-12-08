import { Component, input } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [UpperCasePipe, DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Parent -> enfant : la conférence cliquée dans la liste (Signal input)
  conference = input.required<Conference>();

  placesRestantes(): number {
    const c = this.conference();
    return c.maxParticipants - c.nbParticipants;
  }
}
