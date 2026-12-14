import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LearnAutocomplete } from './learn-material/learn-autocomplete/learn-autocomplete';
import { LearnBadge } from './learn-material/learn-badge/learn-badge';
import { LearnBottomSheet } from './learn-material/learn-bottom-sheet/learn-bottom-sheet';
import { LearnButton } from './learn-material/learn-button/learn-button';
import { LearnButtonToggle } from './learn-material/learn-button-toggle/learn-button-toggle';
import { LearnCard } from './learn-material/learn-card/learn-card';
import { LearnCheckbox } from './learn-material/learn-checkbox/learn-checkbox';
import { LearnChips } from './learn-material/learn-chips/learn-chips';
import { LearnDatepicker } from './learn-material/learn-datepicker/learn-datepicker';
import { LearnDialog } from './learn-material/learn-dialog/learn-dialog';
import { Divider } from './learn-material/divider/divider';
import { ExpansionPannel } from './learn-material/expansion-pannel/expansion-pannel';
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

// Material
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

@NgModule({
  declarations: [
    App,
    LearnAutocomplete,
    LearnBadge,
    LearnBottomSheet,
    LearnButton,
    LearnButtonToggle,
    LearnCard,
    LearnCheckbox,
    LearnChips,
    LearnDatepicker,
    LearnDialog,
    Divider,
    ExpansionPannel,
    LearnFormField,
    LearnGridList,
    LearnInput,
    LearnList,
    LearnMenu,
    LearnPagination,
    LearnProgressBar,
    LearnProgressSpinner,
    LearnRadioButton,
    LearnRadioRipple,
    LearnSelect,
    LearnSideNav,
    LearnSlideToggle,
    LearnSlider,
    LearnSnackbar,
    LearnSortHeader,
    LearnStepper,
    LearnTable,
    LearnTabs,
    LearnTimepicker,
    LearnToolbar,
    LearnTooltip,
    LearnTree,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatAutocompleteModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy,
    },
  ],
  bootstrap: [App],
})
export class AppModule {}

// Trans India
