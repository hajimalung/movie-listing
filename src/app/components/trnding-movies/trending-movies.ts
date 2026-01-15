import { Component, computed, inject, OnInit, output } from "@angular/core";
import { Card } from "../card/card";
import { MovieBasicDetails } from "../../data-models/movie-models";
import { trendingMoviesStore } from "../../store/trending-movies.store";

@Component({
  selector: "app-trending-movies",
  templateUrl: "./trending-movies.html",
  styleUrl: "./trending-movies.scss",
  imports: [Card]
})
export class TrendingMovies implements OnInit {
  trendingMociesStore = inject(trendingMoviesStore);

  movieSelected = output<MovieBasicDetails>();

  movieList = computed(() =>this.trendingMociesStore.filteredMovies());

  ngOnInit() {
    this.trendingMociesStore.loadTrendingMovies();
  }
}
