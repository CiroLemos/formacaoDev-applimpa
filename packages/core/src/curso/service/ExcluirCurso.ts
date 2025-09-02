import Curso from "../model/Curso"
import RepositorioCurso from "../provider/RepositorioCurso"
import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"

export default class ExcluirCurso extends CasoDeUsoAdmin<string, Curso | null> {
    constructor(private readonly repo: RepositorioCurso) {
        super()
    }

    executarComoAdmin(id: string): Promise<Curso | null> {
        return this.repo.excluir(id)
    }
}
