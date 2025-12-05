import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
   
@Component({
  selector: 'app-vacancydetaildialogcomponent',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vacancydetaildialogcomponent.html',
})
export class Vacancydetaildialogcomponent {

  constructor(
    private dialogRef: MatDialogRef<Vacancydetaildialogcomponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  close() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close(this.data); // Envía datos actualizados
  }
}
