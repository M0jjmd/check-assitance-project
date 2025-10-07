import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Alumne {
  name: string;
  state: 'present' | 'absent' | 'none';
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newStudent: string = '';
  view: 'all' | 'present' | 'absent' = 'all';
  alumnes: Alumne[] = [];

  afegirAlumne() {
    const nom = this.newStudent.trim();
    if (nom) {
      this.alumnes.push({ name: nom, state: 'none' });
      this.newStudent = '';
    }
  }

  marcarPresent(alumne: Alumne) {
    alumne.state = 'present';
  }

  marcarAbsent(alumne: Alumne) {
    alumne.state = 'absent';
  }

  esborrarAlumne(alumne: Alumne) {
    this.alumnes = this.alumnes.filter(a => a !== alumne);
  }

  get alumnesFiltrats(): Alumne[] {
    if (this.view === 'present') return this.alumnes.filter(a => a.state === 'present');
    if (this.view === 'absent') return this.alumnes.filter(a => a.state === 'absent');
    return this.alumnes;
  }
}