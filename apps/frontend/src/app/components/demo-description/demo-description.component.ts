import { Component } from '@angular/core';
import { NavigationBaseComponent } from '../../core/components/navigation-base/navigation-base.component';

@Component({
  selector: 'app-demo-description',
  templateUrl: './demo-description.component.html',
  styleUrls: ['./demo-description.component.scss'],
})
export class DemoDescriptionComponent extends NavigationBaseComponent {

  constructor() { super(); }

}
