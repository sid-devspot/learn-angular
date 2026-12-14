
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-learn-autocomplete',
  standalone: false,
  templateUrl: './learn-autocomplete.html',
  styleUrl: './learn-autocomplete.scss',
})
export class LearnAutocomplete {

  // Simple autocomplete options
  frameworks: string[] = [
    'Angular',
    'React',
    'Vue',
    'Svelte',
    'Next.js',
    'Nuxt',
    'Express',
  ];

  // Custom filtering options
  languages: string[] = [
    'JavaScript',
    'Java',
    'TypeScript',
    'Python',
    'C',
    'C++',
    'C#',
    'Go',
    'Kotlin',
    'Swift',
  ];

  languageControl = new FormControl('');

  filteredOptions = this.languageControl.valueChanges.pipe(
    startWith(''),
    map(value => this.filterLanguages(value || ''))
  );

  filterLanguages(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.languages.filter(language =>
      language.toLowerCase().startsWith(filterValue)
    );
  }

  // Code examples displayed in the lesson

  simpleExampleCode = `
<mat-autocomplete #auto="matAutocomplete">
  @for (option of options; track option) {
    <mat-option [value]="option">
      {{ option }}
    </mat-option>
  }
</mat-autocomplete>

<input
  matInput
  [matAutocomplete]="auto"
/>
`;

  filterExampleCode = `
languageControl = new FormControl('');

filteredOptions = this.languageControl.valueChanges.pipe(
  startWith(''),
  map(value => this.filterLanguages(value || ''))
);

filterLanguages(value: string): string[] {
  const filterValue = value.toLowerCase();

  return this.languages.filter(language =>
    language.toLowerCase().startsWith(filterValue)
  );
}
`;
}
