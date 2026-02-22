import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie';
import { ErrorHandlerService } from './error-handler-service';
import { StateService } from './state-service';
import { catchError, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);

  private allMovies = signal<Movie[]>([]);

  private errorHandler = inject(ErrorHandlerService);

  private state = inject(StateService);

  getAllMovies() {
    this.state.setLoading(true);
    this.state.setError(null);

    this.http.get<Movie[]>('http://127.0.0.1:3000/movies')
      .pipe(
        catchError(err => this.errorHandler.handleError(err))
      )
      .subscribe({
        next: prods => {
          this.state.setMovies(prods);
          this.state.setLoading(false);
          this.allMovies.set(prods);
        },
        error: () => {
          this.state.setLoading(false);
        }
      });


  }

  getMovieById(id: string) {
    this.state.setLoading(true);
    this.state.setError(null);

    this.http.get<Movie>(
      `http://127.0.0.1:3000/movies/${id}`
    )
      .pipe(catchError(err => this.errorHandler.handleError(err)))
      .subscribe({
        next: prod => {
          this.state.setMovieDetail(prod);
          this.state.setLoading(false);
        },
        error: () => {
          this.state.setLoading(false);
        }
      })
  }

  filterMovies(query: string) {
    this.state.setMovies(
      this.allMovies().filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.description.toLowerCase().includes(query.toLowerCase())
      )
    )

  }

  createMovie(movie: any): Observable<Movie> {
    return this.http.post<Movie>('http://127.0.0.1:3000/movies', movie)
      .pipe(catchError(err => this.errorHandler.handleError(err)));
  }
}
