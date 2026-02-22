import { Component, inject, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { RouterLink } from '@angular/router';
import { StateService } from '../../services/state-service';

@Component({
  selector: 'app-movie-card',
  imports: [RouterLink],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {

  private state = inject(StateService);

  @Input() movie!: Movie;

  @Input() detail: boolean = false;

  get isFavorite(): boolean {
    return this.state.isFavorite(this.movie);
  }

  toggleFavorite(): void {
    this.state.toggleFavoriteItem(this.movie);
  }

}
