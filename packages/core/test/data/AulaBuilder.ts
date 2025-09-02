import { Aula, AulaProps } from "../../src"
import NomesAula from "./NomesAula"
import { faker } from "@faker-js/faker"

export default class AulaBuilder {
    private constructor(public props: AulaProps) {}

    static criar(nome?: string): AulaBuilder {
        return new AulaBuilder({
            nome: nome ?? NomesAula.aleatorio(),
            duracao: faker.number.int({ min: 90, max: 3600 }),
            video: faker.internet.url(),
            ordem: faker.number.int({ min: 1, max: 100 }),
            visivel: faker.datatype.boolean({ probability: 0.9 }),
        })
    }

    static criarListaCom(qtde: number): Aula[] {
        const aula = (i: number) =>
            AulaBuilder.criar()
                .comOrdem(i + 1)
                .agora()
        return Array.from({ length: qtde }).map((_, i) => aula(i))
    }

    comId(id: string): AulaBuilder {
        this.props.id = id
        return this
    }

    comNome(nome: string): AulaBuilder {
        this.props.nome = nome
        return this
    }

    semNome(): AulaBuilder {
        this.props.nome = undefined
        return this
    }

    comDuracao(duracao: number): AulaBuilder {
        this.props.duracao = duracao
        return this
    }

    semDuracao(): AulaBuilder {
        this.props.duracao = undefined
        return this
    }

    comOrdem(ordem: number): AulaBuilder {
        this.props.ordem = ordem
        return this
    }

    semOrdem(): AulaBuilder {
        this.props.ordem = undefined
        return this
    }

    visivel(): AulaBuilder {
        this.props.visivel = true
        return this
    }

    invisivel(): AulaBuilder {
        this.props.visivel = false
        return this
    }

    semVisivel(): AulaBuilder {
        this.props.visivel = undefined
        return this
    }

    agora(): Aula {
        return new Aula(this.props)
    }
}
