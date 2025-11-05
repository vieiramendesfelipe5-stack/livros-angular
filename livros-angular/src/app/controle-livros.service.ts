import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable()
export class ControleLivrosService {
  public livros: Livro[] = [
    { codigo: 1, codEditora: 1, titulo: 'Angular para Iniciantes', resumo: 'Introdução ao Angular', autores: ['Ana Silva', 'João Souza'] },
    { codigo: 2, codEditora: 2, titulo: 'TypeScript Avançado', resumo: 'Detalhes do TypeScript', autores: ['Carlos Lima'] },
    { codigo: 3, codEditora: 3, titulo: 'Front-End Profissional', resumo: 'Boas práticas de Front-End', autores: ['Mariana Dias', 'Pedro Rocha'] }
  ];

  constructor() { }

  obterLivros(): Livro[] {
    return this.livros;
  }

  incluir(livro: Livro): void {
    const maiorCodigo = this.livros.reduce((max, l) => l.codigo > max ? l.codigo : max, 0);
    livro.codigo = maiorCodigo + 1;
    this.livros.push({ ...livro, autores: [...livro.autores] });
  }

  excluir(codigo: number): void {
    const idx = this.livros.findIndex(l => l.codigo === codigo);
    if (idx >= 0) {
      this.livros.splice(idx, 1);
    }
  }
}
