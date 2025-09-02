import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Pagina from "../../shared/Pagina"
import Curso from "../model/Curso"
import RepositorioCurso from "../provider/RepositorioCurso"

type Saida = {
    pagina: Pagina
    qtdePaginas: number
    dados: Curso[]
}

export default class ObterCursos extends CasoDeUsoAdmin<Pagina, Saida> {
    constructor(private readonly repo: RepositorioCurso) {
        super()
    }

    async executarComoAdmin(pagina: Pagina): Promise<Saida> {
        const cursos = await this.repo.obterPagina(pagina, false)
        const qtdeCursos = await this.repo.obterQtde()
        return {
            pagina,
            qtdePaginas: Math.ceil(qtdeCursos / pagina.tamanho),
            dados: cursos,
        }
    }
}
