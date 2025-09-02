import { Usuario } from "../usuario"
import CasoDeUso from "./CasoDeUso"
import Validador from "../utils/Validador"

export default abstract class CasoDeUsoAdmin<E, S> implements CasoDeUso<E, S> {
    executar(entrada: E, usuario?: Usuario): Promise<S> {
        if (!usuario || !usuario.admin) {
            Validador.lancarErro("USUARIO_SEM_PERMISSAO")
        }
        return this.executarComoAdmin(entrada, usuario)
    }

    abstract executarComoAdmin(entrada: E, usuario?: Usuario): Promise<S>
}
