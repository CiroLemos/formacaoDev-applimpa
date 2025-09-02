import { faker } from "@faker-js/faker"
import {
    Curso,
    CursoProps,
    ProgressoAula,
    ProgressoAulaProps,
    ProgressoCurso,
    ProgressoCursoProps,
    Usuario,
    UsuarioProps,
} from "../../src"
import CursoBuilder from "./CursoBuilder"
import Id from "../../src/shared/Id"
import ProgressoAulaBuilder from "./ProgressoAulaBuilder"
import UsuarioBuilder from "./UsuarioBuilder"

export default class ProgressoCursoBuilder {
    private constructor(public props: ProgressoCursoProps) {}

    static criar(qtdeAulas?: number): ProgressoCursoBuilder {
        const curso = CursoBuilder.criar(qtdeAulas).agora()
        const aulas = curso.aulas.todas.map((aula) =>
            ProgressoAulaBuilder.criar().comAula(aula).agora(),
        )

        return new ProgressoCursoBuilder({
            id: Id.novo.valor,
            usuario: UsuarioBuilder.criar().agora().props,
            curso: curso.props,
            data: faker.date.recent(),
            aulaSelecionada: aulas[0].props,
            aulas: aulas.map((aula) => aula.props),
        })
    }

    comId(id: string): ProgressoCursoBuilder {
        this.props.id = id
        return this
    }

    semId(): ProgressoCursoBuilder {
        this.props.id = undefined
        return this
    }

    comUsuario(usuario: Usuario | UsuarioProps): ProgressoCursoBuilder {
        this.props.usuario = usuario instanceof Usuario ? usuario.props : usuario
        return this
    }

    semUsuario(): ProgressoCursoBuilder {
        this.props.usuario = undefined
        return this
    }

    comCurso(curso: Curso | CursoProps): ProgressoCursoBuilder {
        this.props.curso = curso instanceof Curso ? curso.props : curso
        const aulas = (this.props.curso.aulas ?? []).map(
            (aula) => ProgressoAulaBuilder.criar().comAula(aula).agora().props,
        )
        this.props.aulas = aulas
        return this
    }

    semCurso(): ProgressoCursoBuilder {
        this.props.curso = undefined
        return this
    }

    comData(data: Date): ProgressoCursoBuilder {
        this.props.data = data
        return this
    }

    semData(): ProgressoCursoBuilder {
        this.props.data = undefined
        return this
    }

    comAulaSelecionada(aula: ProgressoAula | ProgressoAulaProps): ProgressoCursoBuilder {
        this.props.aulaSelecionada = aula instanceof ProgressoAula ? aula.props : aula
        return this
    }

    semAulaSelecionada(): ProgressoCursoBuilder {
        this.props.aulaSelecionada = undefined
        return this
    }

    comAulas(aulas: ProgressoAulaProps[]): ProgressoCursoBuilder {
        this.props.aulas = [...aulas]
        this.props.aulaSelecionada = this.props.aulas[0]
        return this
    }

    semAulas(): ProgressoCursoBuilder {
        this.props.aulas = undefined
        return this
    }

    agora(): ProgressoCurso {
        return new ProgressoCurso(this.props)
    }
}
