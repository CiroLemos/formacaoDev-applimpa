import { Usuario } from "../../usuario"
import CasoDeUso from "../../shared/CasoDeUso"
import ProgressoCurso from "../model/ProgressoCurso"
import Validador from "../../utils/Validador"

type Entrada = {
    idAula: string
    progresso: ProgressoCurso
}

export default class AlternarMarcacaoAula implements CasoDeUso<Entrada, ProgressoCurso> {
    async executar(entrada: Entrada, usuario: Usuario): Promise<ProgressoCurso> {
        const { progresso, idAula } = entrada
        if (progresso.usuario.diferente(usuario)) {
            return Validador.lancarErro("USUARIO_SEM_PERMISSAO")
        }
        return progresso.alternarAula(idAula)
    }
}
