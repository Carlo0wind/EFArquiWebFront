import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {Router} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatToolbar} from '@angular/material/toolbar';
import {MatIconButton} from '@angular/material/button';
import {MatTooltip} from '@angular/material/tooltip';

@Component({
  selector: 'app-navbar-component',
  imports: [
    MatIcon,
    MatMenu,
    MatMenuTrigger,
    MatToolbar,
    MatIconButton,
    MatMenuItem,
    MatTooltip
  ],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent implements OnInit {
  username = '';
  userRole = '';

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      if (user) {
        this.username = user.username;
        this.userRole = this.getRoleDisplay(user.roles);
      }
    });
  }

  getRoleDisplay(roles: string[]): string {
    if (!roles || roles.length === 0) return 'Usuario';
    return roles[0].replace('ROLE_', '');
  }

  logout(): void {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
      this.authService.logout();
    }
  }

  navigateToHome(): void {
    this.router.navigate(['home']);
  }

  navigateToReportes(): void {
    this.router.navigate(['reportes'])
  }

  isPoliRole(): boolean { //CAMBIAR AL ROLE QUE SE DESEA
    return this.authService.hasRole('ROLE_POLI');
  }
}
