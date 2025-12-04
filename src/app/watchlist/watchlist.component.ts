import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CloseButtonComponent } from '../close-button/close-button.component';

interface Movie{
  id:number,
  title:string,
  isWatched:boolean
}

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [CommonModule, FormsModule, CloseButtonComponent],
  templateUrl: './watchlist.component.html',
  styleUrl: './watchlist.component.css'
})
export class WatchlistComponent {


  // 1. STATE: The list of movies
  movies = signal<Movie[]>([
    { id: 1, title: 'Inception', isWatched: true },
    { id: 2, title: 'Interstellar', isWatched: false }
  ])

  newMovieTitle=signal('')  // for adding new movie 

  // 2. COMPUTED: Automatic Stats
  watchedCount = computed(() => this.movies().filter(m => m.isWatched).length);
  totalCount = computed(()=> this.movies().length);

  // 3. ACTIONS

  addMovie(){
    if(!this.newMovieTitle()) return 

    const newMovie : Movie = {
      id:Date.now(),
      title: this.newMovieTitle(),
      isWatched: false
    }

    this.movies.update(list => [newMovie, ...list]) // add to top
    this.newMovieTitle.set('');
  }

  toggleWatched(id: number) {
    this.movies.update(list => 
      list.map(m => m.id === id ? { ...m, isWatched: !m.isWatched } : m)
    );
  }

  deleteMovie(id: number, event: Event) {
    event.stopPropagation(); // Stop the click from triggering 'toggleWatched'
    this.movies.update(list => list.filter(m => m.id !== id));
  }


}
