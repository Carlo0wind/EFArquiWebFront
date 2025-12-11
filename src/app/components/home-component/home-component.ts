import {Component, OnInit} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {MatCard, MatCardContent} from '@angular/material/card';

@Component({
  selector: 'app-home-component',
  imports: [
    MatCardContent,
    MatCard,

  ],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  username: string = '';
  roles: string[] = [];

  // Datos del estudiante - Personaliza estos datos
  studentData = {
    nombre: 'Carlo Jesus Garcia Tina',
    codigo: 'U202315055',
    seccion: '5871',
    anio: new Date().getFullYear(),
    fotoUrl: 'student-photo.jpeg'
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.roles = this.authService.getRoles();
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/default-avatar.png';
  }
}
