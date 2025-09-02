import { Aula, Curso, CursoProps } from "../../src"
import NomesCurso from "./NomesCurso"
import AulaBuilder from "./AulaBuilder"
import { faker } from "@faker-js/faker"

export default class CursoBuilder {
    private constructor(private props: CursoProps) {}

    static criar(qtdeAulas: number = 10) {
        return new CursoBuilder({
            nome: NomesCurso.aleatorio(),
            descricao: "Descrição do curso",
            imagem: faker.image.url(),
            preco: 100,
            duracao: 100,
            quantidadeDeAulas: qtdeAulas,
            aulas: AulaBuilder.criarListaCom(qtdeAulas).map((aula) => aula.props),
        })
    }

    comId(id: string): CursoBuilder {
        this.props.id = id
        return this
    }

    semId(): CursoBuilder {
        this.props.id = undefined
        return this
    }

    comNome(nome: string): CursoBuilder {
        this.props.nome = nome
        return this
    }

    semNome(): CursoBuilder {
        this.props.nome = undefined
        return this
    }

    comDescricao(descricao: string): CursoBuilder {
        this.props.descricao = descricao
        return this
    }

    semDescricao(): CursoBuilder {
        this.props.descricao = undefined
        return this
    }

    comPreco(preco: number): CursoBuilder {
        this.props.preco = preco
        return this
    }

    semPreco(): CursoBuilder {
        this.props.preco = undefined
        return this
    }

    comDuracao(duracao: number): CursoBuilder {
        this.props.duracao = duracao
        return this
    }

    semDuracao(): CursoBuilder {
        this.props.duracao = undefined
        return this
    }

    comQuantidadeDeAulas(quantidadeDeAulas: number): CursoBuilder {
        this.props.quantidadeDeAulas = quantidadeDeAulas
        return this
    }

    semQuantidadeDeAulas(): CursoBuilder {
        this.props.quantidadeDeAulas = undefined
        return this
    }

    comAulas(aulas: Aula[]): CursoBuilder {
        this.props.aulas = aulas.map((a) => a.props)
        return this
    }

    semAulas(): CursoBuilder {
        this.props.aulas = undefined
        return this
    }

    publicado(): CursoBuilder {
        this.props.publicado = true
        return this
    }

    rascunho(): CursoBuilder {
        this.props.publicado = false
        return this
    }

    agora(): Curso {
        return new Curso(this.props)
    }
}
