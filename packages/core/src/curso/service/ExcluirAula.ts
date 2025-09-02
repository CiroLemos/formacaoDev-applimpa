import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Curso from "../model/Curso"

type Entrada = {
    idAula: string
    curso: Curso
}

export default class ExcluirAula extends CasoDeUsoAdmin<Entrada, Curso> {
    async executarComoAdmin(entrada: Entrada): Promise<Curso> {
        return entrada.curso.excluirAula(entrada.idAula)
    }
}
