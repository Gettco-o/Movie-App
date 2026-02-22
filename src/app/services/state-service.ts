import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private _movies$ = new BehaviorSubject<Movie[]>([]);
  private _movieDetail$ = new BehaviorSubject<Movie>({} as Movie)
  private _favorite$ = new BehaviorSubject<Movie[]>([]);
  private _loading$ = new BehaviorSubject<boolean>(false);
  private _error$ = new BehaviorSubject<string | null>(null);

  readonly movies$ = this._movies$.asObservable();
  readonly movieDetail$ = this._movieDetail$.asObservable();
  readonly favorite$ = this._favorite$.asObservable();
  readonly loading$ = this._loading$.asObservable();
  readonly error$ = this._error$.asObservable();

  readonly favoriteCount$ = this.favorite$.pipe(map(fav => fav.length));
  readonly isFavorite$ = this.movieDetail$.pipe(
    map(movie => this._favorite$.value.some(m => m.id === movie.id))
  );
  
  setMovies(movies: Movie[]): void {
    this._movies$.next([...movies]);
  }

  setMovieDetail(movie: Movie): void {
    this._movieDetail$.next(movie);
  }

  addMovie(movie: Movie): void {
    this._movies$.next([...this._movies$.value, movie]);
  }

  updateMovie(movie: Movie): void {
    this._movies$.next(
      this._movies$.value.map(m => (m.id === movie.id ? { ...m, ...movie } : m))
    );
  }

  setLoading(isLoading: boolean): void {
    this._loading$.next(isLoading);
  }

  setError(msg: string | null) {
    this._error$.next(msg);
  }

  addToFavorite(movie: Movie): void {
    this._favorite$.next([...this._favorite$.value, movie]);
  }

  removeFromFavorite(movieId: string): void {
    this._favorite$.next(this._favorite$.value.filter(m => m.id !== movieId));
  }

  clearFavorite(): void {
    this._favorite$.next([]);
  }

  isFavorite(movie: Movie): boolean {
    return this._favorite$.value.some(m => m.id === movie.id);
  }

  toggleFavoriteItem(movie: Movie): void {
    if (this.isFavorite(movie)) {
      this.removeFromFavorite(movie.id);
    } else {
      this.addToFavorite(movie);
    }
  }
}
