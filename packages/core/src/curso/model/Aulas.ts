import Id from "../../shared/Id"
import Aula, { AulaProps } from "./Aula"

export default class Aulas {
    readonly todas: Aula[]

    constructor(todas: AulaProps[]) {
        const props = [...(todas ?? [])]
            .map((aula, i) => ({ i, aula }))
            .sort((a, b) => {
                if (a.aula.ordem === b.aula.ordem) return a.i - b.i
                return a.aula.ordem! - b.aula.ordem!
            })
            .map((a) => a.aula)
            .map((a, i) => ({ ...a, ordem: i + 1 }))
        this.todas = props.map((p) => new Aula(p))
    }

    get props(): AulaProps[] {
        return this.todas.map((a) => a.props)
    }

    contem(aula: Aula | Id | string): boolean {
        const aulaId = this.idSimples(aula)
        return this.todas.some((a) => a.id.valor === aulaId)
    }

    incluir(aula: Aula, posicao?: number): Aulas {
        const aulas = [...this.props]
        posicao != null ? aulas.splice(posicao, 0, aula.props) : aulas.push(aula.props)
        return new Aulas(aulas.map((p, i) => ({ ...p, ordem: i + 1 })))
    }

    excluir(aula: Aula | Id | string): Aulas {
        const aulaId = this.idSimples(aula)
        return new Aulas(this.props.filter((a) => a.id !== aulaId))
    }

    atualizar(aula: Aula): Aulas {
        const aulaId = this.idSimples(aula)
        const aulas = this.todas.map((a) => {
            return a.id.valor === aulaId ? aula : a
        })
        return new Aulas(aulas.map((a, i) => ({ ...a.props, ordem: i + 1 })))
    }

    naoEncontradas(aulas: Aulas): Aulas {
        const ids = aulas.todas.map((a) => a.id.valor)
        const naoEncontradas = this.todas.filter((a) => !ids.includes(a.id.valor))
        return new Aulas(naoEncontradas.map((a) => a.props))
    }

    alternarVisibilidade(aula: Aula | Id | string): Aulas {
        const aulaId = this.idSimples(aula)
        return new Aulas(
            this.props.map((a) => (a.id === aulaId ? { ...a, visivel: !a.visivel } : a)),
        )
    }

    mover(aula: Aula | Id | string, delta: number): Aulas {
        const aulaId = this.idSimples(aula)

        const origem = this.todas.findIndex((a) => a.id.valor === aulaId)
        if (origem === -1) return this

        const destino = origem + delta
        if (destino < 0 || destino >= this.todas.length) return this

        const aulasProps = [...this.props]
        const [aulaParaMover] = aulasProps.splice(origem, 1)
        aulasProps.splice(destino, 0, aulaParaMover)

        return new Aulas(aulasProps.map((p, i) => ({ ...p, ordem: i + 1 })))
    }

    private idSimples(aula: Aula | Id | string): string {
        return aula instanceof Aula
            ? aula.id.valor
            : aula instanceof Id
            ? aula.valor
            : aula
    }
}
