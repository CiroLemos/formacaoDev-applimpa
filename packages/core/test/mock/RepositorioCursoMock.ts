import { Curso, Pagina, RepositorioCurso } from "../../src"

export default class RepositorioCursoMock implements RepositorioCurso {
    constructor(private readonly cursos: Curso[] = []) {}

    async obterPagina(pagina: Pagina): Promise<Curso[]> {
        const { numero, tamanho } = pagina
        const inicio = (numero - 1) * tamanho
        const fim = inicio + tamanho
        return this.cursos.slice(inicio, fim)
    }

    async obterQtde(): Promise<number> {
        return this.cursos.length
    }

    async obterPorId(id: string): Promise<Curso | null> {
        return this.cursos.find((c) => c.id.valor === id) ?? null
    }

    async salvar(curso: Curso): Promise<Curso> {
        const index = this.cursos.findIndex((c) => c.id.valor === curso.id.valor)
        if (index >= 0) {
            this.cursos[index] = curso
        } else {
            this.cursos.push(curso)
        }
        return curso
    }

    async excluir(id: string): Promise<Curso | null> {
        const index = this.cursos.findIndex((c) => c.id.valor === id)
        if (index >= 0) {
            const curso = this.cursos[index]
            this.cursos.splice(index, 1)
            return curso
        }
        return null
    }
}
