import CasoDeUso from "../../shared/CasoDeUso"
import Pagina from "../../shared/Pagina"
import Curso from "../model/Curso"
import RepositorioCurso from "../provider/RepositorioCurso"

type Saida = {
    pagina: Pagina
    qtdePaginas: number
    dados: Curso[]
}

export default class ObterCursosPublicados implements CasoDeUso<Pagina, Saida> {
    constructor(private readonly repo: RepositorioCurso) {}

    async executar(pagina: Pagina): Promise<Saida> {
        const cursos = await this.repo.obterPagina(pagina, true)
        const qtdeCursos = await this.repo.obterQtde()
        return {
            pagina,
            qtdePaginas: Math.ceil(qtdeCursos / pagina.tamanho),
            dados: cursos,
        }
    }
}
