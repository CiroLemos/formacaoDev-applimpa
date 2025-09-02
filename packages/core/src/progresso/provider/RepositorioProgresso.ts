import ProgressoCurso from "../model/ProgressoCurso"

export default interface RepositorioProgresso {
    obterPorUsuarioECurso(
        usuarioId: string,
        cursoId: string,
    ): Promise<ProgressoCurso | null>
    salvar(progresso: ProgressoCurso): Promise<ProgressoCurso>
}
