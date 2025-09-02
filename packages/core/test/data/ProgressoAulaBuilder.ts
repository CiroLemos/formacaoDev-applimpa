import { faker } from "@faker-js/faker"
import NomesAula from "./NomesAula"
import { Aula, AulaProps, ProgressoAula, ProgressoAulaProps } from "../../src"
import Id from "../../src/shared/Id"
import AulaBuilder from "./AulaBuilder"

export default class ProgressoAulaBuilder {
    private constructor(public props: ProgressoAulaProps) {}

    static criar(): ProgressoAulaBuilder {
        const iniciado = faker.datatype.boolean()
        const concluido = faker.datatype.boolean()
        const aula = AulaBuilder.criar().agora().props
        return new ProgressoAulaBuilder({
            id: Id.novo.valor,
            aula,
            duracao: aula.duracao,
            dataInicio: iniciado ? faker.date.recent() : undefined,
            dataConclusao: concluido ? faker.date.recent() : undefined,
        })
    }

    static criarListaCom(qtde: number = 10): ProgressoAula[] {
        return Array.from({ length: qtde }).map(() =>
            ProgressoAulaBuilder.criar().agora(),
        )
    }

    comId(id: string): ProgressoAulaBuilder {
        this.props.id = id
        return this
    }

    semId(): ProgressoAulaBuilder {
        this.props.id = undefined
        return this
    }

    comAula(aula: Aula | AulaProps): ProgressoAulaBuilder {
        this.props.aula = aula instanceof Aula ? aula.props : aula
        return this
    }

    semAula(): ProgressoAulaBuilder {
        this.props.aula = undefined
        return this
    }

    comDuracao(duracao: number): ProgressoAulaBuilder {
        this.props.duracao = duracao
        return this
    }

    semDuracao(): ProgressoAulaBuilder {
        this.props.duracao = undefined
        return this
    }

    comDataInicio(data: Date): ProgressoAulaBuilder {
        this.props.dataInicio = data
        return this
    }

    comDataConclusao(data: Date): ProgressoAulaBuilder {
        this.props.dataConclusao = data
        return this
    }

    iniciado(): ProgressoAulaBuilder {
        this.props.dataInicio = new Date()
        return this
    }

    naoIniciado(): ProgressoAulaBuilder {
        this.props.dataInicio = undefined
        return this
    }

    concluido(): ProgressoAulaBuilder {
        this.props.dataConclusao = new Date()
        return this
    }

    naoConcluido(): ProgressoAulaBuilder {
        this.props.dataConclusao = undefined
        return this
    }

    agora(): ProgressoAula {
        return new ProgressoAula(this.props)
    }
}
