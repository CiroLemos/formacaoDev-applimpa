import { AlternarMarcacaoAula, ProgressoCurso, SelecionarAula, Usuario } from "core"
import { ProgressoCursoDTO, UsuarioDTO } from "../dto"

export default class ProgressoCursoFacade {
    constructor(private usuario: UsuarioDTO | null) {}

    async alternarMarcacaoAula(
        idAula: string,
        progresso: ProgressoCursoDTO,
    ): Promise<ProgressoCursoDTO> {
        const novoProgresso = await new AlternarMarcacaoAula().executar(
            { idAula, progresso: new ProgressoCurso(progresso) },
            new Usuario(this.usuario!),
        )
        return novoProgresso.props
    }

    async selecionarAula(
        idAula: string,
        progresso: ProgressoCursoDTO,
    ): Promise<ProgressoCursoDTO> {
        const novoProgresso = await new SelecionarAula().executar(
            { idAula, progresso: new ProgressoCurso(progresso) },
            new Usuario(this.usuario!),
        )
        return novoProgresso.props
    }
}
