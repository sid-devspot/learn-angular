import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('learn-angular');
  links: any = [
    {
      parent: 'Material',
      child: [
        { path: 'learnAutocomplete', component: 'Autocomplete' },
        { path: 'learnBadge', component: 'Badge' },
        { path: 'learnBottomSheet', component: 'Bottom Sheet' },
        { path: 'learnButton', component: 'Button' },
        { path: 'learnButtonToggle', component: 'Button Toggle' },
        { path: 'learnCard', component: 'Card' },
        { path: 'learnCheckbox', component: 'Chips' },
        { path: 'learnChips', component: 'Chips' },
        { path: 'learnDatepicker', component: 'Datepicker' },
        { path: 'learnDialog', component: 'Dialog' },
        { path: 'learnFormField', component: 'FormField' },
        { path: 'learnGridList', component: 'Grid List' },
        { path: 'learnInput', component: 'Input' },
        { path: 'learnList', component: 'List' },
        { path: 'learnMenu', component: 'Menu' },
        { path: 'learnPagination', component: 'Pagination' },
        { path: 'learnProgressBar', component: 'Progress Bar' },
        { path: 'learnProressSpinner', component: 'Progress Spinner' },
        { path: 'learnRadioButton', component: 'Radio Button' },
        { path: 'learnRadioRipple', component: 'Radio Ripple' },
        { path: 'learnSelect', component: 'Select' },
        { path: 'learnSideNav', component: 'Side Nav' },
        { path: 'learnSlideToggle', component: 'Slide Toggle' },
        { path: 'learnSlider', component: 'Slider' },
        { path: 'learnSnackbar', component: 'Snackbar' },
        { path: 'learnSortHeader', component: 'Sort Header' },
        { path: 'learnStepper', component: 'Stepper' },
        { path: 'learnTable', component: 'Table' },
        { path: 'learnTabs', component: 'Tabs' },
        { path: 'learnTimepicker', component: 'Timepicker' },
        { path: 'learnToolbar', component: 'Toolbar' },
        { path: 'learnTooltip', component: 'Tooltip' },
        { path: 'learnTree', component: 'Tree' },
      ],
    },
  ];
  selectedCategory = 'Material';
  currentLink: any[] = [];
  isDarkMode = false;

  ngOnInit() {
    this.getCurrentLink(this.links[0]);
  }

  getCurrentLink(data: any) {
    this.selectedCategory = data.parent;
    this.currentLink = data.child;
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('angular-notes-theme', this.isDarkMode ? 'dark' : 'light');
  }
}
