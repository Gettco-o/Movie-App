import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { StateService } from '../../services/state-service';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie-service';
import { AsyncPipe } from '@angular/common';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movie-list',
  imports: [AsyncPipe, MovieCard],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  private movieService = inject(MovieService)

  authService = inject(AuthService);

  state = inject(StateService);

  movies$ = this.state.movies$;

  error$ = this.state.error$;

  loading$ = this.state.loading$;

  isauthenticated$ = this.authService.isAuthenticated$;

  ngOnInit() {
    this.movieService.getAllMovies();
  }
  
  setSelected(movie: Movie) {
    this.state.toggleFavoriteItem(movie);
  }
}
