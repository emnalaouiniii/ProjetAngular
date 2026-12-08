import { Component, input } from '@angular/core';

@Component({
  selector: 'app-inscription-conference',
  imports: [],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  // Grâce à withComponentInputBinding(), les paramètres :id et :title
  // de l'URL sont reçus directement dans ces input() (Signals)
  id = input<string>();
  title = input<string>();
}
