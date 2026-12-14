import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LearnAutocomplete } from './learn-material/learn-autocomplete/learn-autocomplete';
import { LearnBadge } from './learn-material/learn-badge/learn-badge';
import { LearnBottomSheet } from './learn-material/learn-bottom-sheet/learn-bottom-sheet';
import { LearnButton } from './learn-material/learn-button/learn-button';
import { LearnButtonToggle } from './learn-material/learn-button-toggle/learn-button-toggle';
import { LearnCard } from './learn-material/learn-card/learn-card';
import { LearnChips } from './learn-material/learn-chips/learn-chips';
import { LearnDatepicker } from './learn-material/learn-datepicker/learn-datepicker';
import { LearnDialog } from './learn-material/learn-dialog/learn-dialog';
import { LearnFormField } from './learn-material/learn-form-field/learn-form-field';
import { LearnGridList } from './learn-material/learn-grid-list/learn-grid-list';
import { LearnInput } from './learn-material/learn-input/learn-input';
import { LearnList } from './learn-material/learn-list/learn-list';
import { LearnMenu } from './learn-material/learn-menu/learn-menu';
import { LearnPagination } from './learn-material/learn-pagination/learn-pagination';
import { LearnProgressBar } from './learn-material/learn-progress-bar/learn-progress-bar';
import { LearnProgressSpinner } from './learn-material/learn-progress-spinner/learn-progress-spinner';
import { LearnRadioButton } from './learn-material/learn-radio-button/learn-radio-button';
import { LearnRadioRipple } from './learn-material/learn-radio-ripple/learn-radio-ripple';
import { LearnSelect } from './learn-material/learn-select/learn-select';
import { LearnSideNav } from './learn-material/learn-side-nav/learn-side-nav';
import { LearnSlideToggle } from './learn-material/learn-slide-toggle/learn-slide-toggle';
import { LearnSlider } from './learn-material/learn-slider/learn-slider';
import { LearnSnackbar } from './learn-material/learn-snackbar/learn-snackbar';
import { LearnSortHeader } from './learn-material/learn-sort-header/learn-sort-header';
import { LearnStepper } from './learn-material/learn-stepper/learn-stepper';
import { LearnTable } from './learn-material/learn-table/learn-table';
import { LearnTabs } from './learn-material/learn-tabs/learn-tabs';
import { LearnTimepicker } from './learn-material/learn-timepicker/learn-timepicker';
import { LearnToolbar } from './learn-material/learn-toolbar/learn-toolbar';
import { LearnTooltip } from './learn-material/learn-tooltip/learn-tooltip';
import { LearnTree } from './learn-material/learn-tree/learn-tree';

const routes: Routes = [
  // Materials
  { path: 'learnAutocomplete', component: LearnAutocomplete },
  { path: 'learnBadge', component: LearnBadge },
  { path: 'learnBottomSheet', component: LearnBottomSheet },
  { path: 'learnButton', component: LearnButton },
  { path: 'learnButtonToggle', component: LearnButtonToggle },
  { path: 'learnCard', component: LearnCard },
  { path: 'learnCheckbox', component: LearnChips },
  { path: 'learnChips', component: LearnChips },
  { path: 'learnDatepicker', component: LearnDatepicker },
  { path: 'learnDialog', component: LearnDialog },
  { path: 'learnFormField', component: LearnFormField },
  { path: 'learnGridList', component: LearnGridList },
  { path: 'learnInput', component: LearnInput },
  { path: 'learnList', component: LearnList },
  { path: 'learnMenu', component: LearnMenu },
  { path: 'learnPagination', component: LearnPagination },
  { path: 'learnProgressBar', component: LearnProgressBar },
  { path: 'learnProressSpinner', component: LearnProgressSpinner },
  { path: 'learnRadioButton', component: LearnRadioButton },
  { path: 'learnRadioRipple', component: LearnRadioRipple },
  { path: 'learnSelect', component: LearnSelect },
  { path: 'learnSideNav', component: LearnSideNav },
  { path: 'learnSlideToggle', component: LearnSlideToggle },
  { path: 'learnSlider', component: LearnSlider },
  { path: 'learnSnackbar', component: LearnSnackbar },
  { path: 'learnSortHeader', component: LearnSortHeader },
  { path: 'learnStepper', component: LearnStepper },
  { path: 'learnTable', component: LearnTable },
  { path: 'learnTabs', component: LearnTabs },
  { path: 'learnTimepicker', component: LearnTimepicker },
  { path: 'learnToolbar', component: LearnToolbar },
  { path: 'learnTooltip', component: LearnTooltip },
  { path: 'learnTree', component: LearnTree },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
