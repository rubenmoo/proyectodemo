import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DragDropModule,
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem
} from '@angular/cdk/drag-drop';
import { Vacancies } from '../services/vacancies';
import { MatDialog } from '@angular/material/dialog';
import { Vacancydetaildialogcomponent } from '../vacancydetaildialogcomponent/vacancydetaildialogcomponent';

@Component({
  selector: 'app-vacanciesboardcomponent',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule
  ],
  templateUrl: './vacanciesboardcomponent.html'
})
export class Vacanciesboardcomponent implements OnInit {

  // COLUMNAS
  todo: any[] = [];
  inprogress: any[] = [];
  done: any[] = [];

  // Loading global
  loading = false;
  error: string | null = null;

  // Infinite scroll states
  page = {
    todo: 1,
    inprogress: 1,
    done: 1
  };

  loadingMore = {
    todo: false,
    inprogress: false,
    done: false
  };

  noMore = {
    todo: false,
    inprogress: false,
    done: false
  };

  constructor(
    private vacanciesService: Vacancies,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadInitialVacancies();
  }

  /* CARGA INICIAL */
  loadInitialVacancies() {
    this.loading = true;
    this.error = null;

    this.vacanciesService.getVacancies(1, 20).subscribe({
      next: (res: any) => {
        const jobs = res?.vacancies ?? [];
        this.todo = jobs.map((j: any) => this.mapVacancy(j));

        // Reset columnas
        this.inprogress = [];
        this.done = [];

        localStorage.setItem('todo', JSON.stringify(this.todo));

        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar vacantes';
        this.loading = false;
      }
    });
  }

  /* INFINITE SCROLL  */
  onScroll(event: any, column: 'todo' | 'inprogress' | 'done') {
    if (
      this.loadingMore[column] ||
      this.noMore[column]
    ) return;

    const target = event.target;
    const scrollPosition = target.scrollTop + target.clientHeight;
    const scrollHeight = target.scrollHeight;

    if (scrollPosition >= scrollHeight - 40) {
      this.loadMore(column);
    }
  }

  loadMore(column: 'todo' | 'inprogress' | 'done') {
    this.loadingMore[column] = true;
    this.page[column]++;

    this.vacanciesService.getVacancies(this.page[column], 20).subscribe({
      next: (res: any) => {
        const jobs = res?.vacancies ?? [];

        if (jobs.length === 0) {
          this.noMore[column] = true;
        } else {
          const mapped = jobs.map((j: any) => this.mapVacancy(j));

          (this[column] as any[]).push(...mapped);

          localStorage.setItem(column, JSON.stringify(this[column]));
        }

        this.loadingMore[column] = false;
      },
      error: () => {
        this.loadingMore[column] = false;
      }
    });
  }

  /*  MAP VACANCY  */
  mapVacancy(j: any) {
    return {
      title: j.joB_NAME || 'Sin vacante',
      company: j.comP_NAME || 'Sin empresa',
      ubication: j.broF_COUNTRY_NAME || 'Sin ubicación',
      salary: j.vacanT_SALARY ? `$${j.vacanT_SALARY}` : '$0',
      modality: j.paymentModalityName || 'No especificado',
      publicationDate: j.vacanT_CREATED
        ? new Date(j.vacanT_CREATED).toLocaleDateString()
        : 'Desconocida',
      description: j.vacanT_DESCRIPTION || 'Sin descripción',
      id: j.vacanT_ID
    };
  }

  /* DRAG & DROP */
  drop(event: CdkDragDrop<any[]>) {
    const mapListas: any = {
      todo: this.todo,
      inprogress: this.inprogress,
      done: this.done,
    };

    const listaOrigen = mapListas[event.previousContainer.id];
    const listaDestino = mapListas[event.container.id];

    if (event.previousContainer === event.container) {
      moveItemInArray(listaDestino, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        listaOrigen,
        listaDestino,
        event.previousIndex,
        event.currentIndex
      );
    }

    localStorage.setItem('todo', JSON.stringify(this.todo));
    localStorage.setItem('inprogress', JSON.stringify(this.inprogress));
    localStorage.setItem('done', JSON.stringify(this.done));
  }

  /* MODAL */
  openVacancyDialog(vac: any) {
    const dialogRef = this.dialog.open(Vacancydetaildialogcomponent, {
      width: '500px',
      data: { ...vac }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;

      const index = this.todo.findIndex(v => v.id === result.id);
      if (index !== -1) this.todo[index] = result;

      localStorage.setItem('todo', JSON.stringify(this.todo));
    });
  }

  /* LIMPIAR TABLERO */
  clearAll() {
    localStorage.clear();

    this.page = { todo: 1, inprogress: 1, done: 1 };
    this.loadingMore = { todo: false, inprogress: false, done: false };
    this.noMore = { todo: false, inprogress: false, done: false };

    this.loadInitialVacancies();
  }
}
