import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Curso from "../model/Curso"
import RepositorioCurso from "../provider/RepositorioCurso"

export default class SalvarCurso extends CasoDeUsoAdmin<Curso, Curso> {
    constructor(private readonly repo: RepositorioCurso) {
        super()
    }

    executarComoAdmin(curso: Curso): Promise<Curso> {
        return this.repo.salvar(curso)
    }
}
