import { Aula, AulaProps } from "../../curso"
import Duracao from "../../shared/Duracao"
import Entidade, { EntidadeProps } from "../../shared/Entidade"
import Validador from "../../utils/Validador"

export interface ProgressoAulaProps extends EntidadeProps {
    aula?: AulaProps
    duracao?: number
    dataInicio?: Date | null
    dataConclusao?: Date | null
}

export default class ProgressoAula extends Entidade<ProgressoAula, ProgressoAulaProps> {
    readonly aula: Aula
    readonly duracao: Duracao
    readonly dataInicio: Date | null
    readonly dataConclusao: Date | null

    constructor(props: ProgressoAulaProps) {
        super(props)

        Validador.valor(props.aula, "aula").naoNulo().lancarSeErro()

        this.aula = new Aula(props.aula!)
        this.duracao = new Duracao(props.duracao!, 1, "duracao")
        this.dataInicio = props.dataInicio ? new Date(props.dataInicio) : null
        this.dataConclusao = props.dataConclusao ? new Date(props.dataConclusao) : null
    }

    get iniciado(): boolean {
        return this.dataInicio != null
    }

    get concluido(): boolean {
        return this.dataConclusao != null
    }

    iniciar(): ProgressoAula {
        return this.clone({ dataInicio: new Date() })
    }

    concluir(): ProgressoAula {
        return this.clone({ dataConclusao: new Date() })
    }

    zerar(): ProgressoAula {
        return this.clone({ dataConclusao: undefined })
    }
}
