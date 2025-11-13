import { Component } from '@angular/core';
import { AgregarPalabraComponent } from './components/agregar-palabra/agregar-palabra.component';
import { ListarPalabraComponent } from './components/listar-palabra/listar-palabra.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AgregarPalabraComponent, ListarPalabraComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  listaPalabras: string[] = [];

  agregarPalabra(palabra: string) {
    this.listaPalabras.push(palabra);
  }

  editarPalabra(index: number) {
    const nuevaPalabra = prompt('Edita la palabra:', this.listaPalabras[index]);
    if (nuevaPalabra && nuevaPalabra.trim()) {
      this.listaPalabras[index] = nuevaPalabra.trim();
    }
  }

  eliminarPalabra(index: number) {
    this.listaPalabras.splice(index, 1);
  }
}
