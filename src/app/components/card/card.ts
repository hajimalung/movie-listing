import { Component } from "@angular/core";
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: "app-card",
  templateUrl: "./card.html",
  styleUrl: "./card.scss",
  imports: [MatCardModule]
})
export class Card {

}
