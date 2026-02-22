import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { ActivatedRoute } from '@angular/router';
import { StateService } from '../../services/state-service';
import { Movie } from '../../models/movie';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { MovieCard } from "../movie-card/movie-card";

@Component({
  selector: 'app-movie-detail',
  imports: [AsyncPipe, MovieCard],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail {
  private movieService = inject(MovieService);
  private route = inject(ActivatedRoute);
  state = inject(StateService);
  movie$ = this.state.movieDetail$;
  loading$ = this.state.loading$;
  error$ = this.state.error$;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const movieId = params['id'];
      this.getMovie(movieId);
    });
  }

  getMovie(id: string) {
    this.movieService.getMovieById(id);
  }
}