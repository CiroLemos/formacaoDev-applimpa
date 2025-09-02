import {
    AlternarVisibilidadeAula,
    Aula,
    Curso,
    ExcluirAula,
    IncluirAula,
    MoverAula,
    Usuario,
} from "core"
import { AulaDTO, CursoDTO, UsuarioDTO } from "../dto"

export default class CursoFacade {
    constructor(private usuario: UsuarioDTO | null) {}

    async incluirAula(
        aula: AulaDTO,
        curso: CursoDTO,
        posicao?: number,
    ): Promise<CursoDTO> {
        const novoCurso = await new IncluirAula().executar(
            { aula: new Aula(aula), curso: new Curso(curso), posicao },
            new Usuario(this.usuario!),
        )
        return novoCurso.props
    }

    async excluirAula(idAula: string, dto: CursoDTO): Promise<CursoDTO> {
        const curso = await new ExcluirAula().executar(
            { idAula, curso: new Curso(dto) },
            new Usuario(this.usuario!),
        )
        return curso.props
    }

    async alternarVisibilidadeAula(idAula: string, dto: CursoDTO): Promise<CursoDTO> {
        const curso = await new AlternarVisibilidadeAula().executar(
            {
                idAula,
                curso: new Curso(dto),
            },
            new Usuario(this.usuario!),
        )
        return curso.props
    }

    async moverAulaPraCima(idAula: string, dto: CursoDTO): Promise<CursoDTO> {
        return this.moverAula(idAula, dto, -1)
    }

    async moverAulaPraBaixo(idAula: string, dto: CursoDTO): Promise<CursoDTO> {
        return this.moverAula(idAula, dto, 1)
    }

    private async moverAula(
        idAula: string,
        dto: CursoDTO,
        delta: number,
    ): Promise<CursoDTO> {
        const curso = await new MoverAula().executar(
            {
                delta,
                idAula,
                curso: new Curso(dto),
            },
            new Usuario(this.usuario!),
        )
        return curso.props
    }
}
