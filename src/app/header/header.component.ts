import { NgIf } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [NgIf, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  sidebar = false;
  scrolled = false;
  toggleSidebar(){
    this.sidebar = !this.sidebar;
  }
  @HostListener('window:scroll',[])
  onWindowsScroll(){
    const scrollPosition = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight- window.innerHeight;
    this.scrolled = (scrollPosition/pageHeight)* 100>=18;
  }

}
