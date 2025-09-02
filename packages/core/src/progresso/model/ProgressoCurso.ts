import { Curso, CursoProps } from "../../curso"
import { Usuario, UsuarioProps } from "../../usuario"
import Duracao from "../../shared/Duracao"
import Entidade, { EntidadeProps } from "../../shared/Entidade"
import ProgressoAula, { ProgressoAulaProps } from "./ProgressoAula"
import Validador from "../../utils/Validador"

export interface ProgressoCursoProps extends EntidadeProps {
    usuario?: UsuarioProps
    curso?: CursoProps
    data?: Date | null
    dataConclusao?: Date | null
    aulas?: ProgressoAulaProps[]
    aulaSelecionada?: ProgressoAulaProps
}

export default class ProgressoCurso extends Entidade<
    ProgressoCurso,
    ProgressoCursoProps
> {
    readonly usuario: Usuario
    readonly curso: Curso
    readonly data: Date
    readonly dataConclusao: Date | null
    readonly aulaSelecionada: ProgressoAula
    readonly aulas: ProgressoAula[]

    constructor(props: ProgressoCursoProps) {
        super({
            ...props,
            aulas: props.aulas?.map((a) => new ProgressoAula(a).props) ?? [],
            dataConclusao: ProgressoCurso.calcularDataConclusao(props),
            aulaSelecionada: ProgressoCurso.calcularAulaSelecionada(props),
        })

        Validador.valor(this.props.aulas, "aulas").naoNulo().naoVazio().lancarSeErro()

        this.usuario = new Usuario(this.props.usuario!)
        this.curso = new Curso(this.props.curso!)
        this.data = this.props.data ? new Date(this.props.data) : new Date()
        this.dataConclusao = this.props.dataConclusao
            ? new Date(this.props.dataConclusao)
            : null
        this.aulas = this.props.aulas!.map((props) => new ProgressoAula(props))
        this.aulaSelecionada = new ProgressoAula(this.props.aulaSelecionada!)
    }

    concluirCurso(): ProgressoCurso {
        if (this.concluido) return this
        const aulas = this.aulas.map((aulaProgresso) => aulaProgresso.concluir().props)
        return this.clone({ aulas, data: new Date() })
    }

    iniciarAula(aulaId: string): ProgressoCurso {
        const aulas = this.aulas.map((aulaProgresso) =>
            this.temId(aulaProgresso, aulaId)
                ? aulaProgresso.iniciar().props
                : aulaProgresso.props,
        )
        return this.clone({ aulas, data: new Date() })
    }

    concluirAula(aulaId: string): ProgressoCurso {
        if (this.concluido) return this
        const aulas = this.aulas.map((aulaProgresso) =>
            this.temId(aulaProgresso, aulaId)
                ? aulaProgresso.concluir().props
                : aulaProgresso.props,
        )
        return this.clone({ aulas, data: new Date() })
    }

    zerarAula(aulaId: string): ProgressoCurso {
        const aulas = this.aulas.map((aulaProgresso) =>
            this.temId(aulaProgresso, aulaId)
                ? aulaProgresso.zerar().props
                : aulaProgresso.props,
        )
        return this.clone({ aulas, data: new Date() })
    }

    alternarAula(aulaId: string): ProgressoCurso {
        const aula = this.progressoAula(aulaId)
        if (!aula) return this
        return aula.concluido ? this.zerarAula(aulaId) : this.concluirAula(aulaId)
    }

    iniciarAulaAtual(): ProgressoCurso {
        return this.iniciarAula(this.aulaSelecionada.aula.id.valor)
    }

    concluirAulaAtual(): ProgressoCurso {
        return this.concluirAula(this.aulaSelecionada.aula.id.valor)
    }

    contem(aulaId: string): boolean {
        return this.aulas.some((a) => this.temId(a, aulaId))
    }

    selecionarAula(aulaId: string): ProgressoCurso {
        if (this.temId(this.aulaSelecionada, aulaId)) return this
        if (!this.contem(aulaId)) return this

        return this.clone({
            aulaSelecionada: this.aulas.find((aulaProgresso) =>
                this.temId(aulaProgresso, aulaId),
            )!.props,
            aulas: this.aulas.map((aulaProgresso) => {
                return this.temId(aulaProgresso, aulaId)
                    ? aulaProgresso.iniciar().props
                    : aulaProgresso.props
            }),
            data: new Date(),
        })
    }

    selecionarProximaAula(): ProgressoCurso {
        const aulaAtual = this.aulas.findIndex(
            (a) => a.id.valor === this.aulaSelecionada.id.valor,
        )
        const proximaAula = this.aulas[aulaAtual + 1]
        return proximaAula ? this.selecionarAula(proximaAula.id.valor) : this
    }

    concluirESelecionarProximaAula(): ProgressoCurso {
        return this.concluirAulaAtual().selecionarProximaAula()
    }

    progressoAula(aulaId: string): ProgressoAula | undefined {
        const progresso = this.aulas.find(
            (aulaProgresso) => aulaProgresso.aula.id.valor === aulaId,
        )
        if (progresso) return progresso
        return this.aulas.find((aulaProgresso) => aulaProgresso.id.valor === aulaId)
    }

    aulasNaoEncontradas(aulas: ProgressoAula[]): ProgressoAula[] {
        const ids = aulas.map((a) => a.aula.id.valor)
        const aulasFaltantes = this.aulas.filter((a) => !ids.includes(a.aula.id.valor))
        return aulasFaltantes
    }

    get concluido() {
        return this.aulas.every((a) => a.concluido)
    }

    get duracaoTotal(): Duracao {
        return this.aulas.reduce(
            (total, aula) => total.somar(aula.duracao),
            new Duracao(),
        )
    }

    get duracaoAssistida(): Duracao {
        return this.aulas
            .filter((a) => a.concluido)
            .reduce((total, aula) => total.somar(aula.duracao), new Duracao())
    }

    get percentualAssistido(): number {
        const fator = this.duracaoAssistida.emSegundos / this.duracaoTotal.emSegundos
        return Math.floor(fator * 100)
    }

    private temId(aulaProgresso: ProgressoAula, id: string) {
        return aulaProgresso.id.valor === id || aulaProgresso.aula.id!.valor === id
    }

    private static calcularDataConclusao(props: ProgressoCursoProps): Date | null {
        const cursoConcluido = props.aulas?.every((a) => a.dataConclusao) ?? false
        return cursoConcluido && !props.dataConclusao
            ? new Date()
            : props.dataConclusao ?? null
    }

    private static calcularAulaSelecionada(
        props: ProgressoCursoProps,
    ): ProgressoAulaProps | undefined {
        if (!props.aulas) return
        if (props.aulaSelecionada) return props.aulaSelecionada

        const algumaIniciada = props.aulas.some((a) => a.dataInicio)
        if (!algumaIniciada) return props.aulas[0]

        const ultimaIniciada = props.aulas.reduce((anterior, atual) => {
            if (!atual.dataInicio) return anterior
            if (atual.dataInicio && !anterior.dataInicio) return atual
            return atual.dataInicio >= anterior.dataInicio! ? atual : anterior
        }, props.aulas[0])

        return ultimaIniciada
    }
}
