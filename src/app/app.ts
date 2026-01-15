import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from "./components/card/card";
import { TrendingMovies } from "./components/trnding-movies/trending-movies";
import { MovieBasicDetails } from './data-models/movie-models';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [ TrendingMovies ]
})
export class App {
  title = signal('Trending movies');

  onMovieSelected($event: MovieBasicDetails) {
    console.log('Selected movie:', $event);
    window.dispatchEvent(new CustomEvent('movieSelected', { detail: $event }));
  }
}
