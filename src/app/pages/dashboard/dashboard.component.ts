import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  stats = [
    { title: 'Total de alunos', value: 128, icon: '👨‍🎓' },
    { title: 'Total de cursos', value: 12, icon: '📚' },
    { title: 'Total de matrículas', value: 245, icon: '📝' },
    { title: 'Matrículas recentes', value: 18, icon: '📈' },
  ];
}
