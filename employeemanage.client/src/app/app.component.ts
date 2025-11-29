import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface Forecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent implements OnInit {
  forecasts: Forecast[] = [];

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.http.get<Forecast[]>('/weatherforecast')
      .subscribe(data => this.forecasts = data);
  }
}
