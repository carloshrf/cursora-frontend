import { Component, OnInit, inject } from '@angular/core';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private readonly studentService = inject(StudentService);

  ngOnInit(): void {
    this.studentService.findAll().subscribe({
      next: (students) => console.log('Alunos carregados:', students),
      error: (error) => console.error('Erro ao carregar alunos:', error),
    });
  }

  stats = [
    { title: 'Total de alunos', value: 128, icon: '👨‍🎓' },
    { title: 'Total de cursos', value: 12, icon: '📚' },
    { title: 'Total de matrículas', value: 245, icon: '📝' },
    { title: 'Matrículas recentes', value: 18, icon: '📈' },
  ];
}
