// src/app/header/header.component.ts
import { Component } from '@angular/core';
import { ThemeService } from '../services/theme.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  constructor(public themeService: ThemeService) {}

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  get themeIcon() {
    return this.themeService.themeIcon;
  }
}
