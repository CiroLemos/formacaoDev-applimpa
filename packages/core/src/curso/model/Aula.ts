import Duracao from "../../shared/Duracao"
import Entidade, { EntidadeProps } from "../../shared/Entidade"
import Ordem from "../../shared/Ordem"
import TextoSimples from "../../shared/TextoSimples"
import Url from "../../shared/Url"

export interface AulaProps extends EntidadeProps {
    nome?: string
    video?: string
    duracao?: number
    visivel?: boolean
    ordem?: number
}

export default class Aula extends Entidade<Aula, AulaProps> {
    readonly nome: TextoSimples
    readonly video: Url
    readonly duracao: Duracao
    readonly visivel: boolean
    readonly ordem: Ordem

    constructor(props: AulaProps) {
        super(props)
        this.nome = new TextoSimples(props.nome!, 3, 80, "nome")
        this.video = new Url(props.video!, "video")
        this.visivel = props.visivel ?? true
        this.duracao = new Duracao(props.duracao!, props.visivel ? 1 : 0, "duracao")
        this.ordem = new Ordem(props.ordem ?? 1, "ordem")
    }
}
