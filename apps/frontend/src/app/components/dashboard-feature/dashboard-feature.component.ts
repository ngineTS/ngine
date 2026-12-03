import { Component } from '@angular/core';
import { ManagementBaseComponent } from '../../core/components/management-base/management-base.component';
import { Color, NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';
import { UserEventService } from '../../core/services/user-event.service';
import { Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dashboard-feature',
  templateUrl: './dashboard-feature.component.html',
  styleUrls: ['./dashboard-feature.component.scss'],
  imports: [NgxChartsModule, MatButtonModule]
})
export class DashboardFeatureComponent extends ManagementBaseComponent<{
  datasetName: string,
  xAbsis: string,
  yAbsis: string,
  chartType: string,
  navigationId: string,
  id: string
}> {

  constructor(
    private _userEventService: UserEventService
  ) { super(); }

  connectionChartDimensions: [number, number] = [0, 0];
  colorScheme: Color = { 
    name: '',
    selectable: true,
    group: ScaleType.Linear,
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA'] 
  };
  connectionChartData: Array<{
    name: string; 
    series: Array<{
      name: string;
      value: number
    }>
  }> = [];

  ngOnInit() {
    this._tableName = 'dashboard_config';
    this._loadItems().subscribe(resp => {
      this._items = resp;
      console.log(this._items);
      if (this._items.length > 0) {
        const dashboardConfig = this._items[0];
        if (dashboardConfig.datasetName === 'mock-transactions') {
          this._http.get<{ transactions: Array<Record<string, string | number>> }>(
            'assets/mock-transactions.json'
          ).subscribe(({ transactions }) => {
            this.connectionChartData = [{
              name: dashboardConfig.datasetName,
              series: transactions.map(transaction => ({
                name: String(transaction[dashboardConfig.xAbsis]),
                value: Number(transaction[dashboardConfig.yAbsis])
              }))
            }];
            console.log(this.connectionChartData);
          });
        }
      }
    });
    this._formInputsConfiguration = {
      datasetName: {
        type: 'dropdown',
        dropdownConfig: { 
          items: ['countries', 'mock-transactions', 'elements']
        },
        alias: 'Dataset Name',
        value: '',
        validators: [Validators.required],
        order: 0
      },
      xAbsis: {
          type: 'dropdown',
          dropdownConfig: { 
            items: ['id', 'account_id', 'type', 'amount', 'currency', 'description', 'category', 'date', 'status']
          },
        alias: 'X-Axis',
        value: '',
        validators: [],
        order: 1
      },
      yAbsis: {
        type: 'dropdown',
        dropdownConfig: { 
          items: ['id', 'account_id', 'type', 'amount', 'currency', 'description', 'category', 'date', 'status']
        },
        alias: 'Y-Axis',
        value: '',
        validators: [],
        order: 2
      },
      chartType: {
        type: 'dropdown',
        dropdownConfig: { 
          items: ['Line', 'Bar', 'Pie']
        },
        alias: 'Chart Type',
        value: '',
        validators: [Validators.required],
        order: 3
      }
    }
  }

}
