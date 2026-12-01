import { Component } from '@angular/core';
import { Profil } from '../profil/profil';
import { Amis } from '../amis/amis';
import { Notifications } from '../notifications/notifications';
import { ConferenceList } from '../conference-list/conference-list';

// Page d'accueil : regroupe profil, amis, notifications et conférences
@Component({
  selector: 'app-home',
  imports: [Profil, Amis, Notifications, ConferenceList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
