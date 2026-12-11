import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthMeService } from '../../services/auth-me.service';
import {
  Course,
  CourseRequest,
  CourseService,
} from '../../services/course.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css',
})
export class CoursesComponent implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly authMeService = inject(AuthMeService);

  permissions: string[] = [];

  hasPermission(permission: string): boolean {
    return this.permissions.includes(permission);
  }

  courses: Course[] = [];
  loading = false;
  errorMessage = '';

  showForm = false;
  saving = false;
  formError = '';

  editingCourseId: string | null = null;

  courseForm: CourseRequest = {
    name: '',
    description: null,
  };

  ngOnInit(): void {
    this.loadCourses();

    this.authMeService.user$.subscribe({
      next: (user) => {
        this.permissions = user.permissions ?? [];
      },
      error: (error) => {
        console.error('Erro ao carregar permissões:', error);
      },
    });
  }

  loadCourses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.courseService.findAll().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar cursos:', error);
        this.errorMessage = 'Não foi possível carregar os cursos.';
        this.loading = false;
      },
    });
  }

  openForm(): void {
    this.editingCourseId = null;
    this.courseForm = { name: '', description: null };
    this.formError = '';
    this.showForm = true;
  }

  editCourse(course: Course): void {
    this.editingCourseId = course.id;

    this.courseForm = {
      name: course.name,
      description: course.description,
    };

    this.formError = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingCourseId = null;
    this.formError = '';
  }

  saveCourse(): void {
    if (!this.courseForm.name.trim()) {
      this.formError = 'Informe o nome do curso.';
      return;
    }

    this.saving = true;
    this.formError = '';

    const request: CourseRequest = {
      name: this.courseForm.name.trim(),
      description: this.courseForm.description?.trim() || null,
    };

    const request$ = this.editingCourseId
      ? this.courseService.update(this.editingCourseId, request)
      : this.courseService.create(request);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.closeForm();
        this.loadCourses();
      },
      error: (error) => {
        console.error('Erro ao salvar curso:', error);

        this.formError =
          error.error?.message || 'Não foi possível salvar o curso.';

        this.saving = false;
      },
    });
  }

  deleteCourse(course: Course): void {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir o curso "${course.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    this.courseService.delete(course.id).subscribe({
      next: () => {
        this.loadCourses();
      },
      error: (error) => {
        console.error('Erro ao excluir curso:', error);

        window.alert(
          error.error?.message || 'Não foi possível excluir o curso.',
        );
      },
    });
  }
}
