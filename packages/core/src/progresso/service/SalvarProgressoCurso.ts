import { Usuario } from "../../usuario"
import CasoDeUso from "../../shared/CasoDeUso"
import ProgressoCurso from "../model/ProgressoCurso"
import RepositorioProgresso from "../provider/RepositorioProgresso"
import Validador from "../../utils/Validador"

export default class SalvarProgressoCurso
    implements CasoDeUso<ProgressoCurso, ProgressoCurso>
{
    constructor(private readonly repo: RepositorioProgresso) {}

    executar(progresso: ProgressoCurso, usuario: Usuario): Promise<ProgressoCurso> {
        if (progresso.usuario.id.diferente(usuario.id)) {
            return Validador.lancarErro("USUARIO_SEM_PERMISSAO")
        }
        return this.repo.salvar(progresso)
    }
}
