import { Component, EventEmitter, inject, Input, Output, Query } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Search } from "./search/search";
import { AuthService } from '../../services/auth-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, Search, AsyncPipe],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {

  @Input() favoriteCount!: number;

  private authService = inject(AuthService);

  isAuthenticated$ = this.authService.isAuthenticated$;

  searchQuery: string = '';

  getSearchQuery(query: string) {
    this.searchQuery = query;
    this.onSearch();
  }

  @Output() search = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.searchQuery);
  }

  logout() {
    this.authService.logout();
  }

}
