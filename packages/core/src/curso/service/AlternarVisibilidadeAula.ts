import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Curso from "../model/Curso"

type Entrada = {
    idAula: string
    curso: Curso
}

export default class AlternarVisibilidadeAula extends CasoDeUsoAdmin<Entrada, Curso> {
    async executarComoAdmin(entrada: Entrada): Promise<Curso> {
        return entrada.curso.alternarVisibilidadeAula(entrada.idAula)
    }
}
