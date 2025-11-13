import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // Importar FormsModule

@Component({
  selector: 'app-agregar-palabra',
  standalone: true,  // Componente standalone
  imports: [CommonModule, FormsModule],  // Asegúrate de que FormsModule esté en imports
  templateUrl: './agregar-palabra.component.html',
  styleUrls: ['./agregar-palabra.component.css']
})
export class AgregarPalabraComponent {
  nuevaPalabra: string = '';
  @Output() palabraAgregada: EventEmitter<string> = new EventEmitter<string>();

  agregarPalabra() {
    if (this.nuevaPalabra.trim()) {
      this.palabraAgregada.emit(this.nuevaPalabra);
      this.nuevaPalabra = '';  // Limpiar el campo de entrada
    }
  }
}
