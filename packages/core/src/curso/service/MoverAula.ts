import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Curso from "../model/Curso"

type Entrada = {
    idAula: string
    curso: Curso
    delta: number
}

export default class MoverAula extends CasoDeUsoAdmin<Entrada, Curso> {
    async executarComoAdmin(entrada: Entrada): Promise<Curso> {
        return entrada.curso.moverAula(entrada.idAula, entrada.delta)
    }
}
