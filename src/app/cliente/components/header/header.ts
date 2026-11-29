import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, Navbar],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isHidden = signal(false);
  private lastScrollY = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 100) {
      this.isHidden.set(false);
    } else if (currentScrollY > this.lastScrollY) {
      this.isHidden.set(true);
    } else if (currentScrollY < this.lastScrollY) {
      this.isHidden.set(false);
    }

    this.lastScrollY = currentScrollY;
  }
}

