import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';  // Asegúrate de importar CommonModule

@Component({
  selector: 'app-listar-palabra',
  standalone: true,  // Asegúrate de que sea un componente standalone
  imports: [CommonModule],  // Importa CommonModule para que *ngFor funcione
  templateUrl: './listar-palabra.component.html',
  styleUrls: ['./listar-palabra.component.css']
})
export class ListarPalabraComponent {
  @Input() palabras: string[] = [];
  @Input() onEditar: Function = () => {};
  @Input() onEliminar: Function = () => {};
}
