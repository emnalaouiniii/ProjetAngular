import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Profil } from './components/profil/profil';
import { ConferenceList } from './components/conference-list/conference-list';
import { InscriptionConference } from './components/inscription-conference/inscription-conference';
import { Amis } from './components/amis/amis';
import { Notifications } from './components/notifications/notifications';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  // Page par défaut au démarrage : redirection vers /accueil
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // Routes statiques
  { path: 'accueil', component: Home, title: 'Accueil' },
  { path: 'profil', component: Profil, title: 'Profil' },
  {
    path: 'conferences',
    component: ConferenceList,
    title: 'Conférences',
    // Child route : InscriptionConference s'affiche dans le <router-outlet>
    // de ConferenceList, en bas de la page (Figure 3)
    children: [
      { path: 'inscription/:id/:title', component: InscriptionConference },
    ],
  },
  { path: 'amis',
     loadComponent: () => import('./components/amis/amis').then(m => m.Amis),},
  { path: 'notifications', component: Notifications, title: 'Notifications' },

  // Route paramétrée : page d'inscription seule (Figure 2)
  { path: 'inscription/:id/:title', component: InscriptionConference, title: 'Inscription' },

  // Faux path dans l'URL -> page 404 (toujours en dernier)
  { path: '**', component: NotFound, title: 'Page introuvable' },
];
