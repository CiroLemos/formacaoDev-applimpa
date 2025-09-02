import { ProgressoCurso, RepositorioProgresso } from "../../src"

export default class RepositorioProgressoMock implements RepositorioProgresso {
    constructor(private readonly progressos: ProgressoCurso[] = []) {}

    async obterPorUsuarioECurso(
        usuarioId: string,
        cursoId: string,
    ): Promise<ProgressoCurso | null> {
        return (
            this.progressos.find((p) => {
                const mesmoUsuario = p.usuario.id.valor === usuarioId
                const mesmoCurso = p.curso.id.valor === cursoId
                return mesmoUsuario && mesmoCurso
            }) ?? null
        )
    }

    async salvar(curso: ProgressoCurso): Promise<ProgressoCurso> {
        const index = this.progressos.findIndex((c) => c.id.valor === curso.id.valor)
        if (index >= 0) {
            this.progressos[index] = curso
        } else {
            this.progressos.push(curso)
        }
        return curso
    }
}
