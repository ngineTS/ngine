import { Component } from '@angular/core';
import { NavigationBaseComponent } from '../../core/components/navigation-base/navigation-base.component';
import { ActivatedRoute, Router } from '@angular/router';
import { SnackBarService } from '../../core/services/snackbar.service';

@Component({
  selector: 'app-welcome-part-1',
  imports: [],
  templateUrl: './welcome-part-1.component.html',
  styleUrl: './welcome-part-1.component.scss'
})
export class WelcomePart1Component extends NavigationBaseComponent {

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private _snackbarService: SnackBarService
  ) { super(); }

  readonly createCommand = 'npx create-ngine-app';

  navigateToGithub() {
    window.open('https://github.com/ngineTS/', '_blank');
  }

  copyCommand(): void {
    if (!navigator.clipboard?.writeText) {
      this._snackbarService.showErrorSnackBar('Unable to access the clipboard.');
      return;
    }

    navigator.clipboard.writeText(this.createCommand)
      .then(() => this._snackbarService.showSuccessSnackBar('Command copied to clipboard.'))
      .catch(() => this._snackbarService.showErrorSnackBar('Unable to copy the command.'));
  }

  navigateToDocumentation() {
    this._router.navigate(['/documentation'], { relativeTo: this._route});
  }

}
