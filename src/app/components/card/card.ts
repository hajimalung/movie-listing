import { Component, computed, input, output, signal } from "@angular/core";
import { MatCardModule } from '@angular/material/card';
import { MovieBasicDetails } from "../../data-models/movie-models";

@Component({
  selector: "app-card",
  templateUrl: "./card.html",
  styleUrl: "./card.scss",
  imports: [MatCardModule]
})
export class Card {
  movie = input<MovieBasicDetails>();
  clicked = output();
}
