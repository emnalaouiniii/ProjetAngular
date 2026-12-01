import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Profil } from './components/profil/profil';
import { ConferenceList } from './components/conference-list/conference-list';
import { ConferenceDetails } from './components/conference-details/conference-details';
import { Amis } from './components/amis/amis';
import { Notifications } from './components/notifications/notifications';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Accueil' },
  { path: 'profil', component: Profil, title: 'Profil' },
  { path: 'conferences', component: ConferenceList, title: 'Conférences' },
  // Route avec paramètre : /conferences/1, /conferences/2...
  { path: 'conferences/:id', component: ConferenceDetails, title: 'Détails de la conférence' },
  { path: 'amis', component: Amis, title: 'Amis' },
  { path: 'notifications', component: Notifications, title: 'Notifications' },
  // Ancienne URL -> redirection
  { path: 'accueil', redirectTo: '', pathMatch: 'full' },
  // Toute autre URL -> page 404 (toujours en dernier)
  { path: '**', component: NotFound, title: 'Page introuvable' },
];
