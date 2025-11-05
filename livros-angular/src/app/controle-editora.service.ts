import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable()
export class ControleEditoraService {
  public editoras: Editora[] = [
    { codEditora: 1, nome: 'Editora Exemplo A' },
    { codEditora: 2, nome: 'Editora Exemplo B' },
    { codEditora: 3, nome: 'Editora Exemplo C' }
  ];

  constructor() { }

  getEditoras(): Editora[] {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    const found = this.editoras.filter(e => e.codEditora === codEditora);
    return found.length ? found[0].nome : '';
  }
}
