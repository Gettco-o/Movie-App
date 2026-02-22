import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from "./components/nav-bar/nav-bar";
import { MovieService } from './services/movie-service';
import { StateService } from './services/state-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private movieService = inject(MovieService);
  state = inject(StateService);

  favorite = this.state.favorite$;

  onSearch(query: string) {
    this.movieService.filterMovies(query);
  }
}
