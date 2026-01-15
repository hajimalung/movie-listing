import { Injectable } from "@angular/core";
import { of } from "rxjs";
import { getTrendingMoviesData } from "../mock-data/trending-movies-data";

@Injectable({
  providedIn: 'root'
})
export class MovieListingAPIService {
  getTrendingMovies() {
    return of(getTrendingMoviesData());
  }
}
