import { Component, inject } from '@angular/core';
import { StateService } from '../../services/state-service';
import { MovieCard } from '../movie-card/movie-card';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-favorite',
  imports: [MovieCard, AsyncPipe],
  templateUrl: './favorite.html',
  styleUrl: './favorite.css',
})
export class Favorite {
  private state = inject(StateService);

  movies$ = this.state.favorite$;
}
