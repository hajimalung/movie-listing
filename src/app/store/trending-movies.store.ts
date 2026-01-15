import { Injectable, inject } from '@angular/core';
import {
  signalStore,
  withState,
  withComputed,
  withMethods,
  patchState,
} from '@ngrx/signals';
import {
  addEntity,
  removeEntity,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { computed } from '@angular/core';
import { MovieBasicDetails } from '../data-models/movie-models';
import { MovieListingAPIService } from '../services/movie-listing-api.service';


interface TrendingMoviesState {
  isLoading: boolean;
  error: string | null;
  filter: string;
}

const initialState: TrendingMoviesState = {
  isLoading: false,
  error: null,
  filter: '',
};

export const trendingMoviesStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<MovieBasicDetails>(),
  withComputed(({ entities, filter }) => ({
    moviesCount: computed(() => entities().length),
    filteredMovies: computed(() => {
      const movies = entities();
      const filterValue = filter().toLowerCase();
      return filterValue
        ? movies.filter(
            (movie) =>
              movie.title.toLowerCase().includes(filterValue) ||
              movie.storyline.toLowerCase().includes(filterValue)
          )
        : movies;
    }),
  })),
  withMethods((store, movieListingService = inject(MovieListingAPIService)) => {
    return {
      loadTrendingMovies: () => {
        patchState(store, { isLoading: true });
        movieListingService.getTrendingMovies().subscribe({
          next: (movies) => {
            patchState(store, setAllEntities(movies), { isLoading: false });
          },
          error: (error) => {
            patchState(store, {
              error: error.message || 'Failed to load movies',
              isLoading: false
            });
          },
        });
      }
    };
  })
);
