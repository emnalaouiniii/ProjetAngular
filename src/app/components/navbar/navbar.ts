import { Component,inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfService } from '../../services/conf-service';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  service=inject(ConfService);
  length=this.service.getConferenceslength();

  menu = [
    { label: 'Accueil', path: '/accueil' },
    { label: 'Profil', path: '/profil' },
    { label: 'Conférences', path: '/conferences' },
    { label: 'Amis', path: '/amis' },
    { label: 'Notifications', path: '/notifications' },
  ];
}
