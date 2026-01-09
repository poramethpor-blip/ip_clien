import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-card-overview',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './card-overview.component.html',
  styleUrls: ['./card-overview.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardOverviewComponent {}
