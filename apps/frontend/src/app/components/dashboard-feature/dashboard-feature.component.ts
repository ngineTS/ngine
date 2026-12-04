import { Component, ElementRef, SimpleChanges, ViewChild } from '@angular/core';
import { ManagementBaseComponent } from '../../core/components/management-base/management-base.component';
import { Color, NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';
import { Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { EMPTY, switchMap, tap } from 'rxjs';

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

  constructor() { super(); }

  @ViewChild('container') container!: ElementRef<HTMLDivElement>;

  chartDimensions: [number, number] = [0, 0];
  colorScheme: Color = { 
    name: '',
    selectable: true,
    group: ScaleType.Linear,
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA'] 
  };
  chartData: Array<{
    name: string; 
    series: Array<{
      name: string;
      value: number
    }>
  }> = [];

  ngOnInit() {
    this._tableName = 'dashboard_config';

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

    this.fetchConfigAndSetupDashboard();
  }

  ngAfterViewInit() {
    this.chartDimensions = [this.container.nativeElement.offsetWidth * 0.95 || 0, 0]
  }

  ngOnChanges(simpleChanges: SimpleChanges) {
    if (simpleChanges["_sizeChanged"]) {
      this.chartDimensions = [this.container.nativeElement.offsetWidth * 0.95 || 0, 0]
    }

    if (simpleChanges["_isEditing"] && this._isEditing && this._items.length > 0) {
      this._editItem(this._items[0])?.afterClosed().subscribe(resp => {
        this._stopEditing.emit(true);
        if (resp === 'edited' || resp === 'deleted') {
          this.fetchConfigAndSetupDashboard();
        }
      });
    }
  }

  fetchConfigAndSetupDashboard() {
    this._loadItems().pipe(
      switchMap(resp => {
        this._items = resp;
        if (this._items.length > 0) {
          const dashboardConfig = this._items[0];
          if (dashboardConfig.datasetName === 'mock-transactions') {
            return this._http.get<{ transactions: Array<Record<string, string | number>> }>(
              'assets/mock-transactions.json'
            ).pipe(
              tap(({ transactions }) => {
                this.chartData = [{
                  name: dashboardConfig.datasetName,
                  series: transactions.map(transaction => ({
                    name: String(transaction[dashboardConfig.xAbsis]),
                    value: Number(transaction[dashboardConfig.yAbsis])
                  }))
                }];
              })
            );
          }
        }
        return EMPTY;
      })
    ).subscribe();
  }

}