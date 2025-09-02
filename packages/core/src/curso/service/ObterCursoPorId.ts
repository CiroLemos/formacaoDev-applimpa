import CasoDeUso from "../../shared/CasoDeUso"
import Curso from "../model/Curso"
import RepositorioCurso from "../provider/RepositorioCurso"
import Validador from "../../utils/Validador"

export default class ObterCursoPorId implements CasoDeUso<string, Curso | null> {
    constructor(private readonly repo: RepositorioCurso) {}

    async executar(id: string): Promise<Curso | null> {
        if (Validador.valor(id).uuid().invalido) return null
        const curso = await this.repo.obterPorId(id)
        return curso
    }
}
