import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
import { StateService } from '../../services/state-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-new-movie',
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './new-movie.html',
  styleUrl: './new-movie.css',
})
export class NewMovie {
  private fb = inject(FormBuilder);
  private movieService = inject(MovieService);
  private router = inject(Router);
  private state = inject(StateService);

  error$ = this.state.error$;
  
  movieForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    year: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
    rating: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
    imageUrl: ['', [Validators.required, Validators.pattern(/^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg))$/i)]],
    genre: ['', Validators.required]
  });

  submitForm() {
    this.movieService.createMovie(this.movieForm.value).subscribe({
      next: (movie) => {
        this.state.addMovie(movie);
        this.movieForm.reset();
        this.router.navigate(['/movies']);
      },
      error: (err) => {
        console.error('Error creating movie:', err);
      }
    });
  }

  clearError() {
    this.state.setError(null);
  }

}
