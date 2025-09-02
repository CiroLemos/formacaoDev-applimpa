import Duracao from "../../shared/Duracao"
import Entidade, { EntidadeProps } from "../../shared/Entidade"
import Id from "../../shared/Id"
import Preco from "../../shared/Preco"
import Quantidade from "../../shared/Quantidade"
import TextoSimples from "../../shared/TextoSimples"
import Url from "../../shared/Url"
import Validador from "../../utils/Validador"
import Aula, { AulaProps } from "./Aula"
import Aulas from "./Aulas"

export interface CursoProps extends EntidadeProps {
    nome?: string
    preco?: number
    descricao?: string
    imagem?: string
    aulas?: AulaProps[]
    duracao?: number
    quantidadeDeAulas?: number
    publicado?: boolean
}

export default class Curso extends Entidade<Curso, CursoProps> {
    readonly nome: TextoSimples
    readonly preco: Preco
    readonly descricao: TextoSimples
    readonly imagem: Url
    readonly aulas: Aulas
    readonly duracao: Duracao
    readonly quantidadeDeAulas: Quantidade
    readonly publicado: boolean = true

    constructor(props: CursoProps) {
        super({
            ...props,
            ...Curso.calcularNumerosDoCurso(props),
        })
        this.nome = new TextoSimples(props.nome!, 3, 80, "nome")
        this.preco = new Preco(props.preco!, "preco")
        this.descricao = new TextoSimples(props.descricao!, 3, 255, "descricao")
        this.imagem = new Url(props.imagem!, "imagem")
        this.aulas = new Aulas(props.aulas!)
        this.duracao = new Duracao(this.props.duracao, 0)
        this.quantidadeDeAulas = new Quantidade(
            this.props.quantidadeDeAulas!,
            0,
            "quantidadeDeAulas",
        )
        const cursoZerado = this.duracao.zerada || this.quantidadeDeAulas.zerada
        this.publicado = cursoZerado ? false : props.publicado ?? true
    }

    get rascunho(): boolean {
        return !this.publicado
    }

    incluirAula(aula: Aula, posicao?: number): Curso {
        return this.clone({ aulas: this.aulas.incluir(aula, posicao).props })
    }

    excluirAula(aula: Aula | Id | string): Curso {
        if (!this.aulas.contem(aula)) return this
        const aulas = this.aulas.excluir(aula).props
        return this.clone({
            aulas,
            quantidadeDeAulas: aulas.length,
            duracao: aulas.reduce((t, a) => t + a.duracao!, 0),
        })
    }

    atualizarAula(aula: Aula): Curso {
        if (!this.aulas.contem(aula)) return this
        return this.clone({ aulas: this.aulas.atualizar(aula).props })
    }

    alternarVisibilidadeAula(aula: Aula | Id | string): Curso {
        if (!this.aulas.contem(aula)) return this
        return this.clone({ aulas: this.aulas.alternarVisibilidade(aula).props })
    }

    moverAula(aula: Aula | Id | string, delta: number): Curso {
        if (!this.aulas.contem(aula)) return this
        return this.clone({ aulas: this.aulas.mover(aula, delta).props })
    }

    private static calcularNumerosDoCurso(props: CursoProps) {
        if (!props.aulas || props.aulas.length === 0) {
            return {
                duracao: props.duracao ?? 0,
                quantidadeDeAulas: props.quantidadeDeAulas ?? 0,
            }
        }

        const aulas = props.aulas.map((props) => new Aula(props))
        const duracao = aulas.reduce((t, a) => t + a.duracao.emSegundos, 0)
        return { duracao, quantidadeDeAulas: aulas.length }
    }
}
