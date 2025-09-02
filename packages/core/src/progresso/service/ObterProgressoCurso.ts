import { RepositorioCurso } from "../../curso"
import { Usuario } from "../../usuario"
import CasoDeUso from "../../shared/CasoDeUso"
import CriarProgressoCurso from "../model/CriarProgressoCurso"
import ProgressoCurso from "../model/ProgressoCurso"
import RepositorioProgresso from "../provider/RepositorioProgresso"
import Validador from "../../utils/Validador"

export default class ObterProgressoCurso implements CasoDeUso<string, ProgressoCurso> {
    constructor(
        private readonly repo: RepositorioProgresso,
        private readonly repoCurso: RepositorioCurso,
    ) {}

    async executar(cursoId: string, usuario: Usuario): Promise<ProgressoCurso> {
        if (Validador.valor(cursoId).uuid().invalido) {
            Validador.lancarErro("CURSO_ID_INVALIDO")
        }
        const curso = await this.repoCurso.obterPorId(cursoId)
        if (!curso) Validador.lancarErro("CURSO_NAO_ENCONTRADO")

        const progressoAtual = await this.repo.obterPorUsuarioECurso(
            usuario.id.valor,
            curso.id.valor,
        )
        
        if (progressoAtual) {
            return new CriarProgressoCurso(curso).sincronizadoCom(progressoAtual)
        } else {
            return new CriarProgressoCurso(curso).novo(usuario)
        }
    }
}
